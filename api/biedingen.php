<?php
/*
 * Huidig bod per veilingkavel (Auction Today / Shopify).
 * Geeft enkel bedrag en aantal biedingen terug: geen namen of e-mailadressen.
 * Resultaat wordt 60 seconden bewaard, zodat Shopify hoogstens 11 aanvragen per minuut krijgt.
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: public, max-age=30');

const SHOP  = '0jfaxc-7d.myshopify.com';
const TTL   = 60;
$cache = __DIR__ . '/.biedingen-cache.json';

// handle (zoals in de link op veiling.html) => [productId, variantId, auctionId]
$KAVELS = [
  'kavel-1-appel-grien'          => [16313929859406, 61911735042382, 310312],
  'kavel-2-hieele-hans-grien'    => [16313929400654, 61911734583630, 310322],
  'kavel-3-oos-nienof'           => [16313929498958, 61911734681934, 310314],
  'kavel-4-wettelmania'          => [16313929564494, 61911734747470, 310316],
  'kavel-5-flipken'              => [16313929531726, 61911734714702, 310317],
  'kavel-6-slaghmoiljer'         => [16313929630030, 61911734813006, 310318],
  'kavel-7-blout-tempelierken'   => [16313929662798, 61911734845774, 310321],
  'kavel-8-marieken'             => [16313929728334, 61911734911310, 310315],
  'kavel-9-ma-papau-en-de-rest'  => [16313929761102, 61911734944078, 310313],
  'kavel-10-grauisj-geschiljert' => [16313929826638, 61911735009614, 310320],
  'kavel-11-int-zwet'            => [16317930078542, 61928105869646, 310614],
];

$old = is_file($cache) ? json_decode((string)file_get_contents($cache), true) : null;
$codes = [];
if ($old && isset($old['ts']) && time() - $old['ts'] < TTL) {
  echo json_encode($old['data'], JSON_UNESCAPED_UNICODE);
  exit;
}

// één aanvraag tegelijk vernieuwt de cache; de rest krijgt de vorige versie
$lock = fopen($cache . '.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
  echo json_encode($old['data'] ?? ['bijgewerkt' => null, 'kavels' => new stdClass], JSON_UNESCAPED_UNICODE);
  exit;
}

$mh = curl_multi_init();
$handles = [];
foreach ($KAVELS as $key => [$p, $v, $a]) {
  $url = 'https://' . SHOP . '/apps/auction-today/customer-portal/api/auction-last-bid'
       . '?shop=' . SHOP . "&productId=$p&variantId=$v&customerId=0&auctionId=$a";
  $ch = curl_init($url);
  curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 15,
    // geen browser-naam gebruiken: Shopify blokkeert servers die zich als browser voordoen
    CURLOPT_USERAGENT      => 'biedingen-site/1.0 (riddersindewortelorde.be)',
    CURLOPT_FOLLOWLOCATION => true,
  ]);
  curl_multi_add_handle($mh, $ch);
  $handles[$key] = $ch;
}
do { $status = curl_multi_exec($mh, $running); if ($running) curl_multi_select($mh); } while ($running && $status == CURLM_OK);

$kavels = [];
$fouten = 0;
foreach ($handles as $key => $ch) {
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  $d = $code == 200 ? json_decode((string)curl_multi_getcontent($ch), true) : null;
  if (is_array($d)) {
    $amounts = [];
    foreach (($d['auctionBiddings'] ?? []) as $b) {
      if (isset($b['amount'])) $amounts[] = (float)$b['amount'];
    }
    $kavels[$key] = [
      'bod'    => $amounts ? max($amounts) : null,
      'aantal' => (int)($d['numberOfBids'] ?? count($d['auctionBiddings'] ?? [])),
    ];
  } else {
    // bij een fout de vorige waarde houden
    $fouten++;
    $codes[$key] = $code . ' ' . curl_error($ch);
    $kavels[$key] = $old['data']['kavels'][$key] ?? ['bod' => null, 'aantal' => 0];
  }
  curl_multi_remove_handle($mh, $ch);
  curl_close($ch);
}
curl_multi_close($mh);

$data = ['bijgewerkt' => gmdate('c'), 'kavels' => $kavels];
if ($fouten) $data['fouten'] = $fouten;
if ($fouten && isset($_GET['debug'])) $data['codes'] = $codes;
file_put_contents($cache, json_encode(['ts' => time(), 'data' => $data], JSON_UNESCAPED_UNICODE), LOCK_EX);
flock($lock, LOCK_UN);
fclose($lock);

echo json_encode($data, JSON_UNESCAPED_UNICODE);
