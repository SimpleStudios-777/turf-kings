'use strict';
/* ---------- real players: this season's key names, all-time greats and college legends ----------
   Names and numbers are for a private fan game. Ratings are guesses made for fun. */
// name|number|age|rating|look, in the order QB RB WR WR WR TE OL DL LB DB DB
const STAR_POS = ['QB', 'RB', 'WR', 'WR', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'DB'];
const STARS = {
  BAL: "Lamar Jackson|8|29|94|4h5b3;Derrick Henry|22|32|90|5h5b3v1;Zay Flowers|4|26|87|4h5b1;Rashod Bateman|7|27|77|4h1b2;Ja'Kobi Lane|6|22|70|4h5b0;Mark Andrews|89|31|81|0h2b3c2;Ronnie Stanley|79|32|84|4h1b3;Trey Hendrickson|91|32|87|0h6b3c3;Roquan Smith|0|29|89|5h5b3;Marlon Humphrey|44|30|80|4h1b3;Nate Wiggins|2|23|82|4h5b0",
  CIN: "Joe Burrow|9|30|95|0h2b0c3;Chase Brown|30|26|83|4h5b1;Ja'Marr Chase|1|26|96|5h5b3v0;Tee Higgins|5|27|87|5h5b3;Andrei Iosivas|80|27|72|2h2b0;Drew Sample|89|30|68|0h2b1c3;Amarius Mims|71|24|81|5h1b2;Dexter Lawrence|97|29|89|5h5b3;Barrett Carter|49|24|72|4h1b1;Dax Hill|23|26|78|3h3b0;Jordan Battle|27|26|77|4h5b1",
  CLE: "Shedeur Sanders|2|24|72|3h1b1;Quinshon Judkins|10|23|81|5h5b1;Jerry Jeudy|3|27|79|5h1b2;KC Concepcion|1|22|74|3h5b0;Denzel Boston|12|22|73|4h1b0;Harold Fannin Jr.|44|22|83|4h5b1;Zion Johnson|77|27|77|4h1b3;Jared Verse|8|26|90|5h5b3;Carson Schwesinger|49|23|85|0h6b0c3;Denzel Ward|21|29|87|4h5b2;Tyson Campbell|7|26|79|4h5b1",
  PIT: "Mason Rudolph|2|31|70|0h2b3c3;Jaylen Warren|30|28|81|4h5b2;DK Metcalf|4|29|84|4h1b3;Michael Pittman Jr.|11|29|81|3h3b3;Germie Bernard|17|23|72|4h5b0;Pat Freiermuth|88|28|77|0h2b3c2;Zach Frazier|54|25|86|0h2b1c1;T.J. Watt|90|32|91|0h2b3c2;Patrick Queen|6|27|80|4h5b3;Jaquan Brisker|3|27|78|4h5b1;Jamel Dean|35|30|81|5h1b2",
  BUF: "Josh Allen|17|30|98|0h2b1c3;James Cook|4|27|90|5h5b2;DJ Moore|2|29|84|4h5b2;Khalil Shakir|10|26|81|3h5b3;Keon Coleman|0|23|73|5h5b2;Dalton Kincaid|86|27|82|0h2b1c3;Dion Dawkins|73|32|85|4h0b3;Greg Rousseau|15|26|83|4h5b1;Terrel Bernard|8|27|79|4h5b2;Christian Benford|47|26|85|5h1b1;Cole Bishop|24|24|79|0h2b1c3",
  MIA: "Malik Willis|2|27|79|4h5b2;De'Von Achane|28|25|90|4h5b1;Malik Washington|6|25|74|4h1b1;Chris Bell|18|22|70|4h5b0;Caleb Douglas|7|23|67|5h1b0;Greg Dulcich|85|26|73|0h6b4c2;Aaron Brewer|55|29|85|4h1b3;Chop Robinson|44|23|76|4h5b0;Jordyn Brooks|20|29|86|5h5b3;JuJu Brents|8|26|71|4h5b1;Dante Trader Jr.|11|23|68|4h1b0",
  NE: "Drake Maye|10|24|93|0h2b0c3;Rhamondre Stevenson|38|28|79|4h5b3;A.J. Brown|1|29|90|4h1b3v1;Romeo Doubs|87|26|79|4h5b2;DeMario Douglas|3|26|74|4h5b0;Hunter Henry|85|32|80|0h2b3c2;Will Campbell|66|22|81|0h2b3c1;Milton Williams|97|27|85|4h5b3;Robert Spillane|14|31|78|0h2b3c2;Christian Gonzalez|0|24|91|3h5b1;Kevin Byard III|31|33|83|4h1b3",
  NYJ: "Geno Smith|7|36|73|4h1b3;Breece Hall|20|25|84|4h5b2;Garrett Wilson|5|26|87|3h3b1;Adonai Mitchell|15|24|72|4h5b0;Omar Cooper Jr.|11|23|74|4h5b0;Mason Taylor|85|22|75|3h3b1;Joe Tippmann|66|25|80|0h2b3c3;T'Vondre Sweat|99|25|78|5h5b3;Jamien Sherwood|44|27|78|4h5b2;Minkah Fitzpatrick|29|30|82|4h1b3;Brandon Stephens|21|29|74|5h1b1",
  HOU: "C.J. Stroud|7|25|82|3h5b1;Woody Marks|4|25|75|4h5b0;Nico Collins|12|27|91|4h1b2;Marvin Harrison Jr.|18|24|78|4h5b1;Xavier Hutchinson|19|26|71|4h5b1;Dalton Schultz|86|30|79|0h2b3c2;Ed Ingram|69|27|77|5h5b3;Will Anderson Jr.|51|25|96|5h5b2;Henry To'oTo'o|39|25|77|2h6b1c0;Derek Stingley Jr.|24|25|93|4h5b1;Kamari Lassiter|3|23|84|5h5b0",
  IND: "Anthony Richardson|5|24|68|5h5b1;Jonathan Taylor|28|27|93|4h5b2;Alec Pierce|14|26|84|0h2b1c3;Deion Burks|80|23|68|4h5b0;Anthony Gould|6|25|66|4h3b0;Tyler Warren|84|24|86|0h6b3c2;Bernhard Raimann|79|29|81|0h6b1c4;Laiatu Latu|97|25|83|3h6b2c0;CJ Allen|53|21|74|4h1b0;Charvarius Ward|7|30|79|5h5b3;Cam Bynum|0|28|80|3h3b2",
  JAX: "Trevor Lawrence|16|27|87|0h6b1c4;Bhayshul Tuten|33|24|78|4h5b0;Brian Thomas Jr.|7|24|81|5h5b1;Jakobi Meyers|3|30|82|4h5b3;Parker Washington|11|24|80|4h1b1;Brenton Strange|85|25|78|0h2b1c2;Ezra Cleveland|76|28|75|0h2b3c3;Josh Hines-Allen|41|29|88|5h5b3;Foyesade Oluokun|23|31|81|5h1b2;Travis Hunter|12|23|82|4h5b1;Jessie Bates III|0|29|85|4h5b2",
  TEN: "Cam Ward|1|24|78|4h5b2;Tony Pollard|20|29|78|4h5b3;Wan'Dale Robinson|4|25|80|4h5b1;Carnell Tate|14|21|79|4h5b0;Elic Ayomanor|5|23|73|4h1b0;Gunnar Helm|84|24|74|0h2b1c3;Peter Skoronski|77|25|82|0h2b1c2;John Franklin-Myers|91|30|80|5h1b3;Cedric Gray|33|24|79|4h5b1;Cor'Dale Flott|18|25|74|5h5b1;Kevin Winston Jr.|23|23|73|4h5b0",
  DEN: "Bo Nix|10|26|85|0h2b1c2;Jonah Coleman|20|23|75|4h1b1;Courtland Sutton|14|31|83|4h1b3;Jaylen Waddle|17|28|85|4h5b2;Pat Bryant|13|23|72|4h5b0;Evan Engram|1|32|75|4h1b3;Quinn Meinerz|77|28|93|0h6b3c3;Nik Bonitto|15|27|90|4h5b2;Alex Singleton|49|33|75|2h2b3c0;Pat Surtain II|2|26|96|4h5b1;Talanoa Hufanga|9|27|86|2h6b1c0",
  KC: "Patrick Mahomes|15|31|93|2h3b1c1;Kenneth Walker III|9|26|86|5h5b1;Rashee Rice|4|26|85|5h5b2;Xavier Worthy|1|23|79|4h5b0;Josh Downs|12|25|78|4h5b1;Travis Kelce|87|37|80|0h2b3c2;Creed Humphrey|52|27|95|0h6b3c5;Chris Jones|95|32|90|4h1b3;Nick Bolton|32|26|84|5h1b3;Mansoor Delane|5|23|77|4h5b0;Alohi Gilman|17|29|76|2h2b1c0",
  LV: "Fernando Mendoza|15|23|78|1h2b0c1;Ashton Jeanty|2|23|87|5h5b1;Tre Tucker|1|25|75|4h5b1;Jalen Nailor|9|27|75|4h5b1;Jack Bech|18|24|71|0h2b0c2;Brock Bowers|89|24|93|0h2b1c3;Tyler Linderbaum|65|26|89|0h2b3c2;Maxx Crosby|98|29|93|0h2b3c2;Nakobe Dean|17|26|81|5h5b1;Eric Stokes|5|27|77|5h5b1;Jeremy Chinn|11|28|77|4h1b2",
  LAC: "Justin Herbert|10|28|90|0h6b1c3;Omarion Hampton|8|23|83|4h5b1;Ladd McConkey|15|25|84|0h2b0c2;Quentin Johnston|1|25|79|5h5b1;Tre' Harris|9|24|73|4h5b0;Charlie Kolar|88|27|71|0h2b1c3;Joe Alt|76|23|91|0h2b1c2;Tuli Tuipulotu|45|24|87|2h6b1c0;Daiyan Henley|0|27|79|4h5b1;Derwin James Jr.|3|30|90|4h5b2;Tarheeb Still|4|24|78|4h5b1",
  CHI: "Caleb Williams|18|25|87|4h5b1;D'Andre Swift|4|27|82|4h5b2;Rome Odunze|15|24|83|3h3b2;Luther Burden III|10|23|83|5h5b0;Kalif Raymond|14|32|71|4h1b2;Colston Loveland|84|22|86|0h6b1c3;Joe Thuney|62|34|90|0h2b3c3;Montez Sweat|98|30|85|5h5b3;T.J. Edwards|53|30|78|0h2b3c2;Jaylon Johnson|1|27|82|4h5b2;Dillon Thieneman|31|22|78|0h2b0c2",
  DET: "Jared Goff|16|32|88|0h2b1c3;Jahmyr Gibbs|0|24|95|4h5b1;Amon-Ra St. Brown|14|27|95|3h3b2;Jameson Williams|1|25|85|4h5b1;Isaac TeSlaa|18|24|74|0h2b1c3;Sam LaPorta|87|25|85|0h2b1c1;Penei Sewell|58|26|97|2h6b3c0;Aidan Hutchinson|97|26|94|0h2b1c2;Jack Campbell|46|26|89|0h2b1c3;Kerby Joseph|31|26|82|5h5b2;Roger McCreary|21|26|74|4h5b1",
  GB: "Jordan Love|10|28|87|4h3b1;Josh Jacobs|8|28|88|4h5b3;Christian Watson|9|27|83|4h5b1;Jayden Reed|11|26|81|3h5b1;Matthew Golden|0|23|77|4h1b0;Tucker Kraft|85|26|87|0h6b3c3;Kevin Zeitler|70|36|78|0h2b3c2;Micah Parsons|1|27|97|4h5b3;Edgerrin Cooper|56|25|83|5h5b1;Xavier McKinney|29|27|91|4h1b2;Evan Williams|33|25|81|4h5b1",
  MIN: "Kirk Cousins|8|38|74|0h2b1c2;Aaron Jones|33|32|78|5h1b3;Justin Jefferson|18|27|95|4h5b1;Jordan Addison|3|24|83|4h5b1;Tai Felton|13|23|68|4h5b0;T.J. Hockenson|87|29|80|0h2b3c3;Christian Darrisaw|71|27|86|5h5b3;Dallas Turner|15|23|81|5h5b0;Blake Cashman|51|30|80|0h2b1c3;Byron Murphy Jr.|7|28|82|4h5b1;Joshua Metellus|44|28|81|5h5b2",
  DAL: "Dak Prescott|4|33|90|3h1b3;Javonte Williams|33|26|85|5h5b3;CeeDee Lamb|88|27|92|4h5b2;George Pickens|3|25|90|5h5b1;Ryan Flournoy|19|27|73|4h1b1;Jake Ferguson|87|27|81|0h2b3c2;Tyler Smith|73|25|89|4h5b2;Quinnen Williams|92|29|89|5h5b3;Dee Winters|53|26|75|5h5b1;DaRon Bland|26|27|77|4h1b2;Jalen Thompson|34|28|77|4h5b1",
  NYG: "J.J. McCarthy|18|23|70|0h2b0c3;Cam Skattebo|44|24|80|0h1b3c2;Malik Nabers|1|23|89|4h5b1;Darnell Mooney|17|29|74|5h5b1;Malachi Fields|88|23|71|5h1b0;Isaiah Likely|9|26|79|5h5b2;Andrew Thomas|78|27|91|5h1b3;Brian Burns|0|28|91|4h5b2;Arvell Reese|52|21|79|5h5b0;Jevón Holland|8|26|79|3h5b2;Paulson Adebo|21|27|77|5h5b1",
  PHI: "Jalen Hurts|1|28|89|4h1b3;Saquon Barkley|26|29|90|4h1b3;DeVonta Smith|6|28|88|5h5b1;Makai Lemon|9|22|76|4h5b0;Dontayvion Wicks|13|25|74|4h5b1;Dallas Goedert|88|31|81|0h2b3c2;Jordan Mailata|68|29|91|3h6b3c0;Jalen Carter|98|25|90|5h5b2;Jihaad Campbell|11|22|78|4h5b0;Quinyon Mitchell|27|25|92|5h5b1;Riq Woolen|2|27|77|5h5b1",
  WAS: "Jayden Daniels|5|26|87|4h5b1;Jacory Croskey-Merritt|22|25|76|5h5b1;Stefon Diggs|3|33|81|4h5b3;Treylon Burks|13|26|68|5h5b1;Antonio Williams|14|22|72|4h1b0;Chig Okonkwo|85|27|76|5h1b1;Sam Cosmi|76|27|82|1h6b3c1;Odafe Oweh|98|28|80|5h5b1;Frankie Luvu|4|30|80|3h6b3c0;Trey Amos|23|24|78|4h5b1;Amik Robertson|2|28|74|4h5b2",
  ATL: "Michael Penix Jr.|9|26|78|4h5b1;Bijan Robinson|7|24|95|4h5b1;Drake London|5|25|89|3h5b1;Jahan Dotson|4|26|70|4h1b1;Zachariah Branch|17|22|74|4h5b0;Kyle Pitts|8|26|83|4h1b1;Chris Lindstrom|63|29|92|0h2b3c3;James Pearce Jr.|27|23|80|4h5b1;Harold Perkins Jr.|56|22|70|4h5b0;A.J. Terrell|24|28|84|4h5b1;Xavier Watts|31|25|81|4h5b0",
  CAR: "Bryce Young|9|25|82|3h1b1;Chuba Hubbard|30|27|80|4h5b2;Tetairoa McMillan|4|23|87|3h6b0c0;Jalen Coker|18|25|78|4h5b1;Brycen Tremayne|87|26|66|1h2b0;Tommy Tremble|82|26|70|4h1b1;Robert Hunt|50|30|84|5h5b3;Derrick Brown|95|28|89|5h1b3;Devin Lloyd|55|28|86|4h5b1;Jaycee Horn|8|27|89|4h5b2;Tre'von Moehrig|7|27|80|4h5b2",
  NO: "Tyler Shough|6|27|80|0h2b1c2;Travis Etienne Jr.|3|27|82|5h5b2;Chris Olave|12|26|88|4h3b1;Jordyn Tyson|0|22|77|4h5b0;Devaughn Vele|14|29|72|2h6b1c0;Juwan Johnson|83|30|79|4h5b2;Erik McCoy|78|29|83|0h2b3c2;Chase Young|99|27|83|4h1b2;Kaden Elliss|55|31|79|1h6b3c1;Kool-Aid McKinstry|1|24|79|4h5b1;Julian Blackmon|23|28|73|4h5b2",
  TB: "Baker Mayfield|6|31|84|0h2b3c2;Bucky Irving|7|24|83|4h5b1;Emeka Egbuka|2|24|85|4h5b1;Chris Godwin Jr.|14|30|80|4h1b2;Ted Hurst|17|22|70|5h5b0;Cade Otton|88|27|76|0h2b1c3;Tristan Wirfs|78|27|95|1h6b3c2;Vita Vea|50|31|85|2h6b3c0;Alex Anzalone|34|32|77|0h6b3c4;Antoine Winfield Jr.|31|28|88|4h1b2;Zyon McCollum|27|27|77|4h5b1",
  ARI: "Carson Beck|19|25|68|0h2b1c3;Jeremiyah Love|4|21|81|4h5b0;Michael Wilson|14|26|80|4h5b1;Reggie Virgil|82|23|66|4h5b0;Simi Fehoko|80|29|62|2h6b1c0;Trey McBride|85|27|94|0h2b3c3;Paris Johnson Jr.|70|25|84|4h1b2;Josh Sweat|10|29|83|5h5b3;Mack Wilson Sr.|1|28|75|5h5b3;Budda Baker|3|30|87|4h5b2;Will Johnson|2|23|76|4h5b0",
  LAR: "Matthew Stafford|9|38|94|0h2b3c2;Kyren Williams|23|26|84|4h5b2;Puka Nacua|12|25|97|2h6b1c0;Davante Adams|17|33|87|4h5b2;Xavier Smith|14|29|67|5h5b1;Tyler Higbee|89|33|73|0h2b3c2;Kevin Dotson|69|30|85|5h5b3;Myles Garrett|95|30|99|5h1b1;Nate Landman|53|28|79|1h2b3c1;Trent McDuffie|22|26|91|3h3b1;Kam Curl|3|27|81|4h5b1",
  SF: "Brock Purdy|13|26|87|0h2b1c3;Christian McCaffrey|23|30|93|0h2b1c3;Mike Evans|5|33|85|4h1b3;Ricky Pearsall|1|26|80|1h6b1c2;Deebo Samuel Sr.|19|30|78|5h5b2;George Kittle|85|33|89|0h6b3c3;Trent Williams|71|38|93|4h1b3;Nick Bosa|97|29|91|0h6b1c3;Fred Warner|54|30|94|3h3b2;Deommodore Lenoir|2|27|84|5h5b1;Ji'Ayir Brown|27|26|74|4h5b1",
  SEA: "Sam Darnold|14|29|85|0h2b1c5;Zach Charbonnet|26|25|79|3h3b1;Jaxon Smith-Njigba|11|24|97|4h5b1;Cooper Kupp|10|33|76|0h6b3c3;Rashid Shaheed|22|28|80|4h5b1;AJ Barner|88|24|78|0h2b1c2;Quenton Nelson|53|30|89|0h2b3c2;Leonard Williams|99|32|90|5h5b3;Ernest Jones IV|13|27|86|5h5b1;Devon Witherspoon|21|26|92|4h5b1;Julian Love|20|28|80|4h5b1"
};
// school: colours (jersey, trim, helmet)
const SCHOOLS = Object.fromEntries(`Alabama,#9e1b32,#f4f4f0,#9e1b32;Auburn,#0c2340,#e87722,#f4f4f0;Baylor,#154734,#ffb81c,#ffb81c;Boston College,#8a100b,#bc9b6a,#bc9b6a;Clemson,#f56600,#522d80,#f56600;Colorado,#1c1c1f,#cfb87c,#cfb87c;Florida,#0021a5,#fa4616,#fa4616;Florida State,#782f40,#ceb888,#ceb888;Georgia,#ba0c2f,#1c1c1f,#ba0c2f;Georgia Tech,#b3a369,#0c2340,#b3a369;Louisville,#ad0000,#1c1c1f,#f4f4f0;LSU,#461d7c,#fdd023,#fdd023;Marshall,#00b140,#f4f4f0,#f4f4f0;Miami,#f47321,#005030,#f4f4f0;Michigan,#0b2a5b,#ffcb05,#0b2a5b;Nebraska,#d00000,#f4f4f0,#f4f4f0;Notre Dame,#0c2340,#c99700,#c99700;Ohio State,#bb0000,#a7b1b7,#a7b1b7;Oklahoma,#841617,#fdf9d8,#841617;Oklahoma State,#ff7300,#1c1c1f,#f4f4f0;Oregon,#154733,#fee123,#154733;Penn State,#0b2a5b,#f4f4f0,#f4f4f0;Pitt,#0a3594,#ffb81c,#ffb81c;South Carolina,#73000a,#1c1c1f,#f4f4f0;Stanford,#8c1515,#f4f4f0,#f4f4f0;Syracuse,#f76900,#0c2340,#f76900;Tennessee,#ff8200,#f4f4f0,#f4f4f0;Texas,#bf5700,#f4f4f0,#f4f4f0;Texas A&M,#500000,#f4f4f0,#500000;Texas Tech,#cc0000,#1c1c1f,#1c1c1f;USC,#990000,#ffc72c,#990000;Virginia,#232d4b,#f84c1e,#f4f4f0;Virginia Tech,#630031,#cf4420,#630031;Washington,#4b2e83,#c9b27c,#c9b27c;West Virginia,#0c2f5c,#eaaa00,#0c2f5c;Wisconsin,#c5050c,#f4f4f0,#f4f4f0;Iowa,#1c1c1f,#ffcd00,#1c1c1f;UCLA,#2774ae,#f2a900,#f2a900;Utah,#cc0000,#f4f4f0,#cc0000;TCU,#4d1979,#a3a9ac,#4d1979;Kansas State,#512888,#d1d1d1,#d1d1d1;Ole Miss,#14213d,#ce1126,#14213d;Boise State,#0033a0,#d64309,#0033a0;Arkansas,#9d2235,#f4f4f0,#9d2235;North Carolina,#7bafd4,#0c2340,#f4f4f0;Michigan State,#18453b,#f4f4f0,#18453b;Arizona State,#8c1d40,#ffc627,#ffc627;Kentucky,#0033a0,#f4f4f0,#0033a0;Missouri,#1c1c1f,#f1b82d,#1c1c1f;Indiana,#990000,#eeedeb,#990000;Purdue,#1c1c1f,#ceb888,#ceb888;Houston,#c8102e,#f4f4f0,#c8102e`.split(';').map(s => { const [n, c1, c2, hc] = s.split(','); return [n, { city: n, name: n, ab: n.slice(0, 3).toUpperCase(), c1, c2, hc, pt: lum(hc) > .8 || lum(hc) < .2 ? '#f0f0ee' : hc, col: 1 }]; }));
const SCHOOLN = Object.keys(SCHOOLS), STATES = 'Texas,Florida,Georgia,California,Ohio,Louisiana,Alabama,Pennsylvania,New Jersey,Illinois,Michigan,Virginia,Mississippi,Tennessee,Hawaii,Arizona,Missouri,Maryland,Oklahoma,Washington,Indiana,Minnesota,South Carolina,North Carolina'.split(',');
// name|position|team|number|rating|archetype|look|peak years|what made them great
const LEGENDS = `Tom Brady|QB|NE|12|99|1|0h2b0c1|2000-2022|Seven rings and never out of a game
Joe Montana|QB|SF|16|98|1|0h2b0c3|1979-1994|Joe Cool, perfect in the biggest games
Peyton Manning|QB|IND|18|98|1|0h2b0c2|1998-2015|Ran the whole offense from the line
Dan Marino|QB|MIA|13|96|0|0h3b0c1|1983-1999|The fastest release anyone had seen
John Elway|QB|DEN|7|96|0|0h2b0c4|1983-1998|The Drive, the helicopter, the cannon
Brett Favre|QB|GB|4|95|0|0h2b1c2|1991-2010|Fearless gunslinger who never sat out
Aaron Rodgers|QB|GB|12|97|0|0h2b3c1|2005-2024|Master of the Hail Mary
Drew Brees|QB|NO|9|96|1|0h1b1c2|2001-2020|Pinpoint accuracy, record after record
Steve Young|QB|SF|8|95|2|0h2b0c1|1985-1999|Lefty who could throw it or take off
Johnny Unitas|QB|IND|19|95|1|0h1b0c1|1956-1973|The golden arm in black high-tops
Michael Vick|QB|ATL|7|94|2|4h5b1|2001-2015|The fastest quarterback of his time
Terry Bradshaw|QB|PIT|12|92|0|0h2b0c4|1970-1983|Four titles with the deep ball
Troy Aikman|QB|DAL|8|91|1|0h2b0c4|1989-2000|Three titles in four years
Warren Moon|QB|TEN|1|91|0|4h1b4|1984-2000|Prettiest spiral in the run and shoot
Kurt Warner|QB|LAR|13|92|1|0h2b1c1|1998-2009|From stocking shelves to the greatest show on turf
Roger Staubach|QB|DAL|12|93|2|0h2b0c1|1969-1979|Captain Comeback
Cam Newton|QB|CAR|1|91|2|4h5b1|2011-2021|Superman at the goal line
Eli Manning|QB|NYG|10|89|1|0h2b0c2|2004-2019|Ice cold in two title games
Fran Tarkenton|QB|MIN|10|91|2|0h2b0c1|1961-1978|The original scrambler
Walter Payton|RB|CHI|34|99|2|4h4b4|1975-1987|Sweetness, who never ran out of bounds
Barry Sanders|RB|DET|20|99|0|5h1b0|1989-1998|Turned losses into highlights
Jim Brown|RB|CLE|32|99|1|4h1b0|1957-1965|Led the league in rushing eight times
Emmitt Smith|RB|DAL|22|96|2|4h1b0|1990-2004|The all-time rushing king
LaDainian Tomlinson|RB|LAC|21|97|2|4h1b0v1|2001-2011|31 touchdowns in a single season
Adrian Peterson|RB|MIN|28|96|1|5h1b2|2007-2021|All Day: 2,097 yards after a torn knee
Marshawn Lynch|RB|SEA|24|92|1|4h5b3v1|2007-2019|Beast Mode shook the ground
Earl Campbell|RB|TEN|34|95|1|5h4b1|1978-1985|Ran through tacklers, not around them
Eric Dickerson|RB|LAR|29|95|0|4h3b0|1983-1993|2,105 yards in goggles
Bo Jackson|RB|LV|34|96|0|5h1b0|1987-1990|Down the tunnel and out of the stadium
Marshall Faulk|RB|LAR|28|95|2|4h0b2v1|1994-2005|A receiver and a runner in one
Terrell Davis|RB|DEN|30|93|2|4h1b2v1|1995-2001|Playoff monster, 2,000-yard man
Gale Sayers|RB|CHI|40|94|0|4h1b0|1965-1971|Give me eighteen inches of daylight
Franco Harris|RB|PIT|32|91|1|3h4b3|1972-1984|The Immaculate Reception
Thurman Thomas|RB|BUF|34|92|2|5h1b2|1988-2000|Engine of the no-huddle offense
Curtis Martin|RB|NYJ|28|91|2|4h1b0|1995-2005|Ten straight thousand-yard seasons
John Riggins|RB|WAS|44|90|1|0h2b1c1|1971-1985|The Diesel on fourth and one
Frank Gore|RB|SF|21|89|1|5h1b2|2005-2020|Sixteen seasons of tough yards
Jerry Rice|WR|SF|80|99|1|5h1b4|1985-2004|The greatest receiver there ever was
Randy Moss|WR|MIN|84|98|0|4h5b1|1998-2012|You got Mossed
Terrell Owens|WR|SF|81|95|2|5h1b2|1996-2010|Get your popcorn ready
Calvin Johnson|WR|DET|81|97|0|5h5b1v1|2007-2015|Megatron
Larry Fitzgerald|WR|ARI|11|95|2|4h5b2|2004-2020|The safest hands in football
Marvin Harrison|WR|IND|88|94|1|5h1b0|1996-2008|143 catches in one season
Cris Carter|WR|MIN|80|93|2|5h1b2|1987-2002|All he did was catch touchdowns
Michael Irvin|WR|DAL|88|92|2|5h1b2|1988-1999|The Playmaker
Steve Smith Sr.|WR|CAR|89|92|0|4h1b2|2001-2016|Ice up, son
Andre Johnson|WR|HOU|80|92|2|5h5b1|2003-2016|Too strong for one defender
Tim Brown|WR|LV|81|91|1|4h1b4|1988-2004|Mr. Raider
Isaac Bruce|WR|LAR|80|91|1|5h0b0|1994-2009|Route-running professor
Julio Jones|WR|ATL|11|94|0|5h5b3v1|2011-2023|Three hundred yards in one afternoon
Chad Johnson|WR|CIN|85|90|1|5h1b2c4|2001-2011|Child, please
Devin Hester|WR|CHI|23|88|0|5h5b1|2006-2016|Do not kick it to him
Lynn Swann|WR|PIT|88|90|1|4h4b0|1974-1982|Ballet in the air
Hines Ward|WR|PIT|86|89|2|2h1b0|1998-2011|Smiled while he blocked you
Julian Edelman|WR|NE|11|87|1|1h2b3c1|2009-2020|The catch by a fingertip
Rob Gronkowski|TE|NE|87|97|2|0h1b1c1|2010-2021|Spiked everything
Tony Gonzalez|TE|KC|88|96|0|3h1b1|1997-2013|Changed what a tight end could be
Antonio Gates|TE|LAC|85|93|0|4h1b2|2003-2018|From the hardwood to the end zone
Shannon Sharpe|TE|DEN|84|93|0|5h1b0|1990-2003|Somebody call the national guard
Kellen Winslow|TE|LAC|80|91|0|4h4b3|1979-1987|Carried off after giving everything
John Mackey|TE|IND|88|90|2|5h1b0|1963-1972|Ran like a fullback after the catch
Jason Witten|TE|DAL|82|90|2|0h2b1c1|2003-2020|Lost his helmet, kept running
Anthony Munoz|OL|CIN|78|98|2|2h2b4c0|1980-1992|The best tackle to ever play
Jonathan Ogden|OL|BAL|75|96|0|5h1b2|1996-2007|Six foot nine and light on his feet
Joe Thomas|OL|CLE|73|96|0|0h1b3c2|2007-2017|10,363 snaps in a row
Larry Allen|OL|DAL|73|97|1|4h1b2|1994-2007|Strongest man in the league
Walter Jones|OL|SEA|71|95|0|5h0b2|1997-2009|Almost never gave up a sack
Bruce Matthews|OL|TEN|74|94|2|0h2b0c2|1983-2001|Played every spot on the line
Jason Kelce|OL|PHI|62|93|2|0h2b3c2|2011-2023|Fastest feet at center
John Hannah|OL|NE|73|94|1|0h2b3c1|1973-1985|Pulling guard from your nightmares
Orlando Pace|OL|LAR|76|94|1|5h1b2|1997-2009|The Pancake man
Willie Roaf|OL|NO|77|93|1|5h1b2|1993-2005|Nasty in the best way
Mike Webster|OL|PIT|52|93|1|0h2b0c2|1974-1990|Iron Mike
Randall McDaniel|OL|MIN|64|92|2|4h1b0|1988-2001|Twelve Pro Bowls from a sprinter's stance
Reggie White|DL|PHI|92|99|2|4h1b3|1985-2000|The Minister of Defense and his hump move
Aaron Donald|DL|LAR|99|99|2|4h1b3|2014-2023|Nobody could block him alone
Bruce Smith|DL|BUF|78|97|0|5h1b2|1985-2003|200 career sacks
Deacon Jones|DL|LAR|75|97|0|5h4b2|1961-1974|He invented the word sack
Joe Greene|DL|PIT|75|97|1|4h4b3|1969-1981|Heart of the Steel Curtain
J.J. Watt|DL|HOU|99|97|2|0h2b1c4|2011-2022|Swatted passes, sacks, everything
Michael Strahan|DL|NYG|92|94|0|4h0b2|1993-2007|22.5 sacks and a famous smile
Warren Sapp|DL|TB|99|94|2|5h5b2|1995-2007|Loud, quick and in your backfield
Alan Page|DL|MIN|88|95|0|4h4b2|1967-1981|A defensive tackle who won MVP
Julius Peppers|DL|CAR|90|94|0|4h1b2|2002-2018|Built like a power forward
Dwight Freeney|DL|IND|93|92|0|5h1b0|2002-2017|The spin move
Bob Lilly|DL|DAL|74|94|2|0h1b0c2|1961-1974|Mr. Cowboy
Jason Taylor|DL|MIA|99|92|0|4h1b1|1997-2011|Long, fast and always near the ball
Richard Dent|DL|CHI|95|91|0|5h1b4|1983-1997|MVP of the '85 title game
Cortez Kennedy|DL|SEA|96|91|1|5h1b2|1990-2000|Tez clogged every gap
Lawrence Taylor|LB|NYG|56|99|0|4h1b0|1981-1993|Changed how offenses line up
Ray Lewis|LB|BAL|52|98|2|5h1b2v1|1996-2012|The dance, the speech, the hits
Dick Butkus|LB|CHI|51|97|2|0h1b0c1|1965-1973|The most feared man in football
Mike Singletary|LB|CHI|50|95|2|5h1b4|1981-1992|Those eyes saw every play coming
Junior Seau|LB|LAC|55|95|2|2h1b0|1990-2009|Pure energy in the middle
Derrick Brooks|LB|TB|55|95|1|5h1b1|1995-2008|Covered like a safety
Von Miller|LB|DEN|58|93|0|4h5b3|2011-2024|Took over a title game
Luke Kuechly|LB|CAR|59|94|1|0h2b1c2|2012-2019|Called out your play before the snap
Brian Urlacher|LB|CHI|54|93|1|0h0b1|2000-2012|A safety in a linebacker's body
Jack Lambert|LB|PIT|58|94|2|0h2b0c4|1974-1984|No front teeth, no mercy
Derrick Thomas|LB|KC|58|94|0|5h1b2|1989-1999|Seven sacks in one game
Bobby Wagner|LB|SEA|54|92|2|5h5b2|2012-2024|Leader of the Legion's front
Zach Thomas|LB|MIA|54|90|2|0h1b1c1|1996-2008|Always underrated, always there
Deion Sanders|DB|ATL|21|99|0|5h3b0|1989-2005|Prime Time
Ed Reed|DB|BAL|20|98|1|4h5b3|2002-2013|Baited the best quarterbacks alive
Troy Polamalu|DB|PIT|43|96|1|2h6b1c0|2003-2014|Hair flying, ball in hand
Rod Woodson|DB|PIT|26|96|1|3h1b4|1987-2003|Corner, safety, returner, sprinter
Ronnie Lott|DB|SF|42|97|2|4h1b4|1981-1994|Hit harder than anyone his size
Charles Woodson|DB|GB|21|95|1|4h1b2|1998-2015|Aged like fine wine
Darrelle Revis|DB|NYJ|24|96|0|4h5b2|2007-2017|Welcome to Revis Island
Champ Bailey|DB|DEN|24|95|0|5h5b1|1999-2013|Quarterbacks simply looked away
Darrell Green|DB|WAS|28|94|0|5h1b0|1983-2002|Fastest man for twenty seasons
Brian Dawkins|DB|PHI|20|94|2|5h0b2v1|1996-2011|Weapon X
Sean Taylor|DB|WAS|21|93|2|4h5b1|2004-2007|Gone too soon, never forgotten
Richard Sherman|DB|SEA|25|92|0|4h5b2|2011-2021|Tipped it and sealed it
Dick Lane|DB|DET|81|94|1|5h1b0|1952-1965|Night Train: 14 picks as a rookie
Ty Law|DB|NE|24|91|1|5h1b2|1995-2009|Physical at the line, clutch late
Ronde Barber|DB|TB|20|91|1|3h0b2|1997-2012|Took one all the way to shut a stadium down
Adam Vinatieri|K|NE|4|95|1|0h1b1c1|1996-2019|In the snow, for the win
Morten Andersen|K|NO|7|92|0|0h2b0c4|1982-2007|The Great Dane
Sebastian Janikowski|K|LV|11|91|0|0h1b1c4|2000-2018|Seabass from anywhere`.split('\n');
// name|position|school|number|rating|archetype|look|season|why campus still talks about them
const CAMPUS = `Tim Tebow|QB|Florida|15|96|2|0h2b0c1|2007|The jump pass and the promise
Vince Young|QB|Texas|10|96|2|4h1b0|2005|Fourth and five, corner of the end zone
Cam Newton|QB|Auburn|2|97|2|4h1b0|2010|One season, zero losses
Joe Burrow|QB|LSU|9|97|1|0h2b0c3|2019|Sixty touchdown passes
Johnny Manziel|QB|Texas A&M|2|93|2|0h2b0c1|2012|Johnny Football broke the pocket and the box score
Lamar Jackson|QB|Louisville|8|95|2|4h1b0|2016|Hurdled a defender on national TV
Robert Griffin III|QB|Baylor|10|93|2|4h5b0|2011|Track speed with a deep ball
Baker Mayfield|QB|Oklahoma|6|92|1|0h2b3c2|2017|Planted the flag
Marcus Mariota|QB|Oregon|8|93|2|2h1b0|2014|Fast break football
Doug Flutie|QB|Boston College|22|92|2|0h2b0c1|1984|The Miracle in Miami
Charlie Ward|QB|Florida State|17|93|2|5h1b0|1993|Point guard, passer, champion
Danny Wuerffel|QB|Florida|7|91|1|0h2b0c4|1996|Fun and gun
Matt Leinart|QB|USC|11|91|1|0h2b1c1|2004|37 wins as a starter
Tommie Frazier|QB|Nebraska|15|95|2|4h1b0|1995|Broke seven tackles on one run
Peyton Manning|QB|Tennessee|16|94|1|0h2b0c2|1997|Conducted the band too
Caleb Williams|QB|USC|13|92|2|4h1b0|2022|Escaped everything
Jayden Daniels|QB|LSU|5|95|2|4h5b0|2023|Threw and ran past everybody
Reggie Bush|RB|USC|5|97|0|3h1b0|2005|Stopped, crossed the field, scored
Herschel Walker|RB|Georgia|34|98|1|4h1b0|1982|A freshman who ran through a safety
Bo Jackson|RB|Auburn|34|97|0|5h1b0|1985|Bo over the top
Barry Sanders|RB|Oklahoma State|21|99|0|5h1b0|1988|The best single season in college history
Archie Griffin|RB|Ohio State|45|94|2|4h4b0|1975|The only two-time Heisman winner
Tony Dorsett|RB|Pitt|33|95|0|4h1b0|1976|Glided to a national title
Ricky Williams|RB|Texas|34|95|1|4h5b0|1998|Locs, power and a record run
Eddie George|RB|Ohio State|27|93|1|5h1b0|1995|314 yards in one afternoon
Ron Dayne|RB|Wisconsin|33|92|1|5h1b0|1999|The Great Dayne
Derrick Henry|RB|Alabama|2|95|1|5h5b0|2015|Give it to him forty times
Christian McCaffrey|RB|Stanford|5|95|2|0h2b0c3|2015|3,864 all-purpose yards
Mike Rozier|RB|Nebraska|30|92|0|4h1b4|1983|Seven yards every time he touched it
Desmond Howard|WR|Michigan|21|94|0|4h1b0|1991|Struck the pose
Randy Moss|WR|Marshall|88|97|0|4h5b0|1997|Scored in every single game
DeVonta Smith|WR|Alabama|6|96|1|5h5b0|2020|Three scores before halftime
Calvin Johnson|WR|Georgia Tech|21|95|0|5h1b0|2006|A prototype before Megatron
Tim Brown|WR|Notre Dame|81|93|1|4h1b0|1987|Back-to-back punt returns
Larry Fitzgerald|WR|Pitt|1|95|2|4h1b0|2003|Caught a score in 18 straight games
Michael Crabtree|WR|Texas Tech|5|93|2|4h1b0|2008|One second left against Texas
Tavon Austin|WR|West Virginia|1|91|0|4h5b0|2012|572 all-purpose yards in one night
Ja'Marr Chase|WR|LSU|1|95|0|5h5b0|2019|Won every jump ball
Kyle Pitts|TE|Florida|84|93|0|4h1b0|2020|Unfair at any position
Brock Bowers|TE|Georgia|19|95|2|0h2b0c3|2022|Ran away from safeties
Keith Jackson|TE|Oklahoma|88|91|0|5h1b0|1985|Long touchdowns from the wishbone
Heath Miller|TE|Virginia|89|90|2|0h2b0c2|2004|Heeeeath
Orlando Pace|OL|Ohio State|75|96|1|5h1b0|1996|Fourth in Heisman voting as a tackle
Bryant McKinnie|OL|Miami|78|94|0|5h1b0|2001|Never allowed a sack in college
Quenton Nelson|OL|Notre Dame|56|94|1|0h2b1c2|2017|Pancakes by the stack
Barrett Jones|OL|Alabama|75|92|2|0h2b0c1|2012|Won awards at three positions
John Hannah|OL|Alabama|73|93|1|0h2b0c1|1972|Bear's favorite blocker
Ndamukong Suh|DL|Nebraska|93|97|2|4h1b0|2009|Wrecked a title game on his own
Hugh Green|DL|Pitt|99|95|0|5h1b0|1980|A defender who nearly won the Heisman
Chase Young|DL|Ohio State|2|94|0|4h1b0|2019|The Predator
Jadeveon Clowney|DL|South Carolina|7|94|0|5h5b0|2012|The Hit
Steve Emtman|DL|Washington|90|92|1|0h2b0c2|1991|Split doubles for a champion
Warren Sapp|DL|Miami|76|93|2|5h1b0|1994|Too quick inside
Brian Bosworth|LB|Oklahoma|44|93|2|0h7b0c4|1986|The Boz
Derrick Thomas|LB|Alabama|55|95|0|5h1b0|1988|27 sacks in one season
Luke Kuechly|LB|Boston College|40|94|1|0h2b0c2|2011|Fourteen tackles a game
Manti Te'o|LB|Notre Dame|5|91|1|2h2b0c0|2012|Seven picks from the middle
Patrick Willis|LB|Ole Miss|49|93|2|5h1b0|2006|Played with a cast, still everywhere
Charles Woodson|DB|Michigan|2|97|1|4h1b0|1997|The defender who won the Heisman
Deion Sanders|DB|Florida State|2|97|0|5h3b0|1988|Showed up in a limo
Travis Hunter|DB|Colorado|12|96|1|4h5b0|2024|Played every snap, both ways
Tyrann Mathieu|DB|LSU|7|94|1|4h5b0c4|2011|Honey Badger
Ed Reed|DB|Miami|20|95|1|4h5b0|2001|Took it from his own teammate and scored
Sean Taylor|DB|Miami|26|94|2|4h1b0|2003|Ten interceptions, three returned
Eric Berry|DB|Tennessee|14|93|1|5h5b0|2008|A magnet for the ball
Sebastian Janikowski|K|Florida State|38|91|0|0h1b0c4|1999|Kickoffs out of the stadium`.split('\n');
const ARI = { QB: ['Cannon', 'Field general', 'Scrambler'], RB: ['Burner', 'Bruiser', 'All-purpose'], WR: ['Deep threat', 'Route technician', 'Possession'], TE: ['Vertical threat', 'Road paver', 'All-rounder'], OL: ['Pass protector', 'Road grader', 'Technician'], DL: ['Speed rusher', 'Run stuffer', 'Game wrecker'], LB: ['Blitzer', 'Coverage backer', 'Enforcer'], DB: ['Shutdown corner', 'Ball hawk', 'Hitter'], K: ['Big leg', 'Automatic'] };
const STAR_ARCH = { 'Lamar Jackson': 2, 'Joe Burrow': 1, 'Josh Allen': 0, 'Patrick Mahomes': 2, 'Jalen Hurts': 2, 'Jayden Daniels': 2, 'Justin Herbert': 0, 'Matthew Stafford': 0, 'Caleb Williams': 2, 'Drake Maye': 0, 'Jared Goff': 1, 'Dak Prescott': 1, 'Brock Purdy': 1, 'Cam Ward': 0, 'Anthony Richardson': 2, 'Malik Willis': 2, 'Bo Nix': 2, 'Derrick Henry': 1, 'Saquon Barkley': 0, 'Jahmyr Gibbs': 0, 'Bijan Robinson': 2, 'Christian McCaffrey': 2, "De'Von Achane": 0, 'Josh Jacobs': 1, 'Jonathan Taylor': 0, "Ja'Marr Chase": 0, 'Justin Jefferson': 1, 'CeeDee Lamb': 1, 'Amon-Ra St. Brown': 1, 'Puka Nacua': 2, 'Tyreek Hill': 0, 'Jameson Williams': 0, 'Jaylen Waddle': 0, 'DK Metcalf': 0, 'A.J. Brown': 2, 'Mike Evans': 2, 'George Kittle': 2, 'Brock Bowers': 0, 'Trey McBride': 2, 'Myles Garrett': 0, 'T.J. Watt': 0, 'Micah Parsons': 0, 'Jalen Carter': 2, 'Chris Jones': 2, 'Dexter Lawrence': 1, 'Vita Vea': 1, 'Fred Warner': 1, 'Derwin James Jr.': 2, 'Budda Baker': 2, 'Pat Surtain II': 0, 'Christian Gonzalez': 0, 'Xavier McKinney': 1 };
// rating shown on a star's card -> rating used in games, so the league average stays playable
const starO = r => Math.round(r < 78 ? lerp(58, 72, clamp((r - 60) / 18, 0, 1)) : r < 88 ? lerp(72, 84, (r - 78) / 10) : lerp(84, 99, (r - 88) / 11));
const starsOf = ab => (STARS[ab] || '').split(';').filter(Boolean).map((s, i) => { const [n, no, a, r, k] = s.split('|'); return { n, p: STAR_POS[i], no: +no, a: +a, r: starO(+r), k, ab, i }; });
{ const q = TEAMS.map(t => { const s = starsOf(t.ab); return [t, avg(s.map(x => x.r)) + (s[0].r - 75) * .22]; }).sort((a, b) => a[1] - b[1]); q.forEach(([t], i) => t.str = 1 + Math.floor(i / 32 * 5)); }
