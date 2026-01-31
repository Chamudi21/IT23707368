import { test, expect } from '@playwright/test';

test('Pos_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata kanna oonee');
  await page.getByText('මට කන්න ඕනේ');
});


test('Pos_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mee aedhuma RS.1300 k vunaa.');
  await page.getByText('මේ ඇදුම RS.1300 ක් වුනා.');
});

test('Pos_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama dhaen paadam karanavaa');
  await page.getByText('මම දැන් පාඩම් කරනවා');
});

test('Pos_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanavaa, habayi adha vahinavaa.');
  await page.getByText('මම ගෙදර යනවා, හැබැයි අද වහිනවා.');
});
test('Pos_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa hodhindha?');
  await page.getByText('ඔයා හොදින්ද?');
});
test('Pos_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('apagee dhainika jiivithayee jalaya bonna, aahaara hadhanna, siithala venna saha pirisidhuva thabaa ganna nitharama prayoojanayata gannavaa. ee nisaa jalaya jiivithayata anivaaryayi kiyala apata paehaedhiLiyi. etharam vatinaakamak thiyena jalaya apathee naasthi nokara, pramaanavathva saha nivaeradhi lesa Bhaavithaa kiriima apa siyaluma dhenaage vagakiimak venavaa.');
  await page.getByText('අපගේ දෛනික ජීවිතයේ ජලය බොන්න, ආහාර හදන්න, සීතල වෙන්න සහ පිරිසිදුව තබා ගන්න නිතරම ප්‍රයෝජනයට ගන්නවා. ඒ නිසා ජලය ජීවිතයට අනිවාර්යයි කියල අපට පැහැදිළියි. එතරම් වටිනාකමක් තියෙන ජලය අපතේ නාස්ති නොකර, ප්‍රමානවත්ව සහ නිවැරදි ලෙස භාවිතා කිරීම අප සියලුම දෙනාගෙ වගකීමක් වෙනවා.');
});
test('Pos_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('meeka kohomadha vaeda karannee?');
  await page.getByText('මේක කොහොමද වැඩ කරන්නේ?');
});
test('Pos_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('vahaama karanna');
  await page.getByText('වහාම කරන්න');
});
test('Pos_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('issarahata yanna ');
  await page.getByText('ඉස්සරහට යන්න');
});
test('Pos_Fun_0010 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('apita kiyanna');
  await page.getByText('අපිට කියන්න');
});
test('Pos_Fun_0011 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api ehema karanavaa');
  await page.getByText('අපි එහෙම කරනවා');
});
test('Pos_Fun_0012 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api ehema karanne naehae');
  await page.getByText('අපි එහෙම කරන්නේ නැහැ ');
});
test('Pos_Fun_0013 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('apita eeka epaa');
  await page.getByText('අපිට ඒක එපා');
});
test('Pos_Fun_0014 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama iiyee polata giyaa');
  await page.getByText('මම ඊයේ පොලට ගියා');
});
test('Pos_Fun_0015 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api heta enavaa');
  await page.getByText('අපි හෙට එනවා');
});
test('Pos_Fun_0016 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('naa naa');
  await page.getByText('නෑ නෑ');
});
test('Pos_Fun_0017 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('suba dhavasak!');
  await page.getByText('සුබ දවසක්!');
});
test('Pos_Fun_0018 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('suba sanDhYaavak!');
  await page.getByText('සුබ සන්ධ්‍යාවක්!');
});
test('Pos_Fun_0019 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNaakaralaa mata meeka karala dhenna puLuvandha?');
  await page.getByText('කරුණාකරලා මට මේක කරල දෙන්න පුළුවන්ද?');
});
test('Pos_Fun_0020 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('party ekak thiyenavaa');
  await page.getByText('party එකක් තියෙනවා');
});
test('Pos_Fun_0021 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama Zoom meeting ekata late venavaa, traffic nisaa.');
  await page.getByText('මම Zoom meeting එකට late වෙනවා, traffic නිසා.');
});
test('Pos_Fun_0022 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api trip eka anuraaDhaapuree yamudha?');
  await page.getByText('අපි trip එක අනුරාධාපුරේ යමුද?');
});
test('Pos_Fun_0023 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('samaavenna ehema dheyak unaata');
  await page.getByText('සමාවෙන්න එහෙම දෙයක් උනාට');
});
test('Pos_Fun_0024 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('elakiri machan');
  await page.getByText('එලකිරි මචන්');
});

//Negative function

test('Neg_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamapaasalyanavaa');
  await page.getByText('මම පාසල් යනවා');
});
test('Neg_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('THATHTHA');
  await page.getByText('තාත්තා');
});
test('Neg_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hetamamayanavaa');
  await page.getByText('හෙට මම යනවා');
});
test('Neg_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('45678');
  await page.getByText('No output expected');
});
test('Neg_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('##');
  await page.getByText('No output expected');
});
test('Neg_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api  adha  meeting  ekata  yanavaa.oyaata  maath  ekka  enna  puluvandha?');
  await page.getByText('අපි  අද  meeting  එකට  යනවා.ඔයාට  මාත්  එක්ක  එන්න  පුලුවන්ද?');
});
test('Neg_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('aDhika vaessa nisaa maarga kotas godak vathura yatin giyaa. e nisaa bus saha car pravaahana pramaadhayak vunaa. police kiyala thibuna alternative paara balanna kiyala. api office yanna kalin msg ekak dhaalaa, meeting eka 10.30 venakam postpone karanna puluvandha kiyalaa aehuva. ee unath samahara aya late vuna nisaa kaaryaalaya aethulata enter venna queue ekak thibunaa.');
  await page.getByText('අධික වැස්ස නිසා මාර්ග කොටස් ගොඩක් වතුර යටින් ගියා. එ නිසා bus සහ car ප්‍රවාහන ප්‍රමාදයක් වුනා. police කියල තිබුන alternative පාර බලන්න කියල. අපි office යන්න කලින් ම්ස්ග් එකක් දාලා, meeting එක 10.30 වෙනකම් postpone කරන්න පුලුවන්ද කියලා ඇහුව. ඒ උනත් සමහර අය late වුන නිසා කාර්යාලය ඇතුලට enter වෙන්න queue එකක් තිබුනා.');
});
test('Neg_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama adha gedhara innee');
  await page.getByText('මම අද ගෙදර ඉන්නේ');
});
test('Neg_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('ela machan, adha class eka skip vuna. teacher mokakda kiyanne?');
  await page.getByText('එල මචන්, අද class එක ස්කිප් වුනා. teacher මොකක්ද කියන්නේ?');
});
test('Neg_Fun_0010 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('meeka hariyata vaeda karanavadha???!!!');
  await page.getByText('මේක හරියට වැඩ කරනවද???!!!');
});
test('Pos_UI_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api heta enavaa');
  await page.getByText('අපි හෙට එනවා');
});