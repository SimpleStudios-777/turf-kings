'use strict';
/* ---------- league content: teams, names, positions, traits ---------- */
// Real pro clubs, for a fan-made game. No official logos: helmets and field art are drawn from colours and letters.
// city, nickname, abbr, primary, secondary, helmet, pants, shape, roof, climate, division, style, stadium, town, lat, lon, seats
const TEAMS = [
  ['Baltimore', 'Ravens', 'BAL', '#2a1a7e', '#c49a2a', '#15131c', '#15131c', 'bowl', '', 'mild', 0, 'Run you over, then run past you', 'M&T Bank Stadium', 'Baltimore, MD', 39.278, -76.623, 70],
  ['Pittsburgh', 'Steelers', 'PIT', '#17181d', '#ffb612', '#17181d', '#ffb612', 'horseshoe', '', 'cold', 0, 'Defense first, always', 'Acrisure Stadium', 'Pittsburgh, PA', 40.447, -80.016, 68],
  ['Cincinnati', 'Bengals', 'CIN', '#f4511e', '#16161a', '#f4511e', '#f0f0ee', 'bowl', '', 'cold', 0, 'Air it out', 'Paycor Stadium', 'Cincinnati, OH', 39.095, -84.516, 66],
  ['Cleveland', 'Browns', 'CLE', '#43260f', '#ff4a0f', '#ff4a0f', '#f0f0ee', 'bowl', '', 'cold', 0, 'Bruising ground game', 'Huntington Bank Field', 'Cleveland, OH', 41.506, -81.699, 67],
  ['Buffalo', 'Bills', 'BUF', '#0b3f9e', '#d3172f', '#f4f4f0', '#f0f0ee', 'bowl', '', 'cold', 1, 'Big arm, bigger weather', 'Highmark Stadium', 'Orchard Park, NY', 42.774, -78.787, 62],
  ['Miami', 'Dolphins', 'MIA', '#00939c', '#fc6a21', '#f4f4f0', '#f0f0ee', 'bowl', '', 'warm', 1, 'Speed everywhere', 'Hard Rock Stadium', 'Miami Gardens, FL', 25.958, -80.239, 65],
  ['New England', 'Patriots', 'NE', '#0c2b57', '#d3172f', '#c3cad2', '#c3cad2', 'horseshoe', '', 'cold', 1, 'Do your job', 'Gillette Stadium', 'Foxborough, MA', 42.091, -71.264, 65],
  ['New York', 'Jets', 'NYJ', '#14654a', '#ffffff', '#14654a', '#f0f0ee', 'bowl', '', 'cold', 1, 'Young and hungry', 'MetLife Stadium', 'East Rutherford, NJ', 40.813, -74.074, 82],
  ['Houston', 'Texans', 'HOU', '#0a2a40', '#c3203a', '#0a2a40', '#f0f0ee', 'dome', 'glass', 'dome', 2, 'Fierce pass rush', 'Reliant Stadium', 'Houston, TX', 29.685, -95.411, 72],
  ['Tennessee', 'Titans', 'TEN', '#4b92db', '#c8102e', '#12305c', '#f0f0ee', 'bowl', '', 'mild', 2, 'Tough in the trenches', 'Nissan Stadium', 'Nashville, TN', 36.166, -86.771, 69],
  ['Indianapolis', 'Colts', 'IND', '#0b3f86', '#ffffff', '#f4f4f0', '#f0f0ee', 'dome', 'glass', 'dome', 2, 'Feed the workhorse', 'Lucas Oil Stadium', 'Indianapolis, IN', 39.76, -86.164, 63],
  ['Jacksonville', 'Jaguars', 'JAX', '#04707f', '#d7a22a', '#16181d', '#f0f0ee', 'bowl', '', 'warm', 2, 'Fast and loose', 'EverBank Stadium', 'Jacksonville, FL', 30.324, -81.637, 68],
  ['Kansas City', 'Chiefs', 'KC', '#e31837', '#ffb81c', '#e31837', '#f0f0ee', 'bowl', '', 'cold', 3, 'Backyard magic', 'Arrowhead Stadium', 'Kansas City, MO', 39.049, -94.484, 76],
  ['Las Vegas', 'Raiders', 'LV', '#17171b', '#b4bbbf', '#b9bfc4', '#b9bfc4', 'dome', 'glass', 'dome', 3, 'All or nothing', 'Allegiant Stadium', 'Paradise, NV', 36.091, -115.184, 65],
  ['Denver', 'Broncos', 'DEN', '#fb4f14', '#0f2c55', '#0f2c55', '#f0f0ee', 'bowl', '', 'cold', 3, 'No-fly zone', 'Empower Field at Mile High', 'Denver, CO', 39.744, -105.02, 76],
  ['Los Angeles', 'Chargers', 'LAC', '#0a82c8', '#ffc20e', '#f4f4f0', '#ffc20e', 'dome', 'glass', 'dome', 3, 'Rocket arm', 'SoFi Stadium', 'Inglewood, CA', 33.953, -118.339, 70],
  ['Chicago', 'Bears', 'CHI', '#12213f', '#dd4a10', '#12213f', '#f0f0ee', 'bowl', '', 'cold', 4, 'Monsters on defense', 'Soldier Field', 'Chicago, IL', 41.862, -87.617, 62],
  ['Green Bay', 'Packers', 'GB', '#1f4a3a', '#ffb612', '#ffb612', '#ffb612', 'bowl', '', 'cold', 4, 'Frozen tradition', 'Lambeau Field', 'Green Bay, WI', 44.501, -88.062, 81],
  ['Detroit', 'Lions', 'DET', '#0a7dc0', '#b0b7bc', '#b0b7bc', '#b0b7bc', 'dome', 'solid', 'dome', 4, 'Grit and gadget plays', 'Ford Field', 'Detroit, MI', 42.34, -83.046, 65],
  ['Minnesota', 'Vikings', 'MIN', '#55298c', '#ffc62f', '#55298c', '#f0f0ee', 'dome', 'glass', 'dome', 4, 'Throw it to the superstar', 'U.S. Bank Stadium', 'Minneapolis, MN', 44.974, -93.258, 67],
  ['Dallas', 'Cowboys', 'DAL', '#0a3a94', '#ccd3da', '#b8c0c8', '#b8c0c8', 'dome', 'glass', 'dome', 5, 'Bright lights, deep shots', 'AT&T Stadium', 'Arlington, TX', 32.747, -97.093, 80],
  ['Philadelphia', 'Eagles', 'PHI', '#07585f', '#b3babd', '#07585f', '#f0f0ee', 'bowl', '', 'mild', 5, 'Win in the trenches', 'Lincoln Financial Field', 'Philadelphia, PA', 39.901, -75.168, 68],
  ['New York', 'Giants', 'NYG', '#123080', '#c3203a', '#123080', '#e4e6ea', 'bowl', '', 'cold', 5, 'Power football', 'MetLife Stadium', 'East Rutherford, NJ', 40.813, -74.074, 82],
  ['Washington', 'Commanders', 'WAS', '#6b1a1a', '#ffb612', '#6b1a1a', '#ffb612', 'bowl', '', 'mild', 5, 'Dual-threat quarterback', 'Northwest Stadium', 'Landover, MD', 38.908, -76.864, 64],
  ['Atlanta', 'Falcons', 'ATL', '#b81e36', '#17181d', '#17181d', '#f0f0ee', 'dome', 'glass', 'dome', 6, 'Track team', 'Mercedes-Benz Stadium', 'Atlanta, GA', 33.755, -84.401, 71],
  ['New Orleans', 'Saints', 'NO', '#17181d', '#d3bc8d', '#d3bc8d', '#d3bc8d', 'dome', 'solid', 'dome', 6, 'Showtime in the dome', 'Caesars Superdome', 'New Orleans, LA', 29.951, -90.081, 73],
  ['Carolina', 'Panthers', 'CAR', '#0a8ed4', '#17181d', '#bfc4c8', '#bfc4c8', 'bowl', '', 'mild', 6, 'Build from the back', 'Bank of America Stadium', 'Charlotte, NC', 35.226, -80.853, 75],
  ['Tampa Bay', 'Buccaneers', 'TB', '#d2141c', '#4a4340', '#6a635c', '#6a635c', 'open', '', 'warm', 6, 'Fire the cannons', 'Raymond James Stadium', 'Tampa, FL', 27.976, -82.503, 69],
  ['San Francisco', '49ers', 'SF', '#b3131c', '#c2a467', '#c2a467', '#c2a467', 'horseshoe', '', 'warm', 7, 'Motion, misdirection, yards', "Levi's Stadium", 'Santa Clara, CA', 37.403, -121.97, 69],
  ['Seattle', 'Seahawks', 'SEA', '#0c2b52', '#69be28', '#0c2b52', '#0c2b52', 'horseshoe', '', 'rain', 7, 'Lockdown secondary', 'Lumen Field', 'Seattle, WA', 47.595, -122.332, 69],
  ['Los Angeles', 'Rams', 'LAR', '#0b3da6', '#ffd100', '#0b3da6', '#ffd100', 'dome', 'glass', 'dome', 7, 'Star power', 'SoFi Stadium', 'Inglewood, CA', 33.953, -118.339, 70],
  ['Arizona', 'Cardinals', 'ARI', '#a3203f', '#f4f4f0', '#f4f4f0', '#f0f0ee', 'dome', 'glass', 'dome', 7, 'Desert heat', 'State Farm Stadium', 'Glendale, AZ', 33.528, -112.263, 63]
].map((t, i) => ({ i, city: t[0], name: t[1], ab: t[2], c1: t[3], c2: t[4], hc: t[5], pt: t[6], str: 3, scene: t[2], shape: t[7], roof: t[8], clim: t[9], div: t[10], style: t[11], sn: t[12], loc: t[13], lat: t[14], lon: t[15], seats: t[16], rival: (i ^ 1) }));
const CONFS = ['AFC', 'NFC'], DIVN = ['North', 'East', 'South', 'West'];
const divName = d => CONFS[d >> 2] + ' ' + DIVN[d & 3];
const LEAGUE = 'NFL', BOWL = 'Super Bowl';
const abT = ab => TEAMS.find(t => t.ab === ab);

const FN = 'Marcus,Deon,Tyler,Jalen,Cole,Andre,Brock,Malik,Trey,Isaiah,Dante,Cody,Xavier,Jamal,Hunter,Reggie,Austin,Darius,Mason,Terrell,Logan,Kendrick,Wyatt,Tavon,Blake,Elijah,Chase,Omar,Dillon,Rashad,Luke,Corey,Nate,Zeke,Bryce,Davion,Grant,Quincy,Jace,Amari,Colt,Devin,Miles,Lamont,Rex,Titus,Silas,Otis,Kofi,Mateo,Rico,Sione,Tavita,Keanu,Boone,Ezra,Dallas,Roman,Vince,Theo,Ike,Barrett,Desmond,Tyson,Cruz,Nico,Roscoe,Bubba,Ace,Jet'.split(',');
const LN = 'Carter,Boone,Whitlock,Okafor,Sanders,Maddox,Rhodes,Vance,Holloway,Pierce,Tate,Bishop,Coleman,Graves,Hawkins,Sterling,Mercer,Dawson,Cross,Fletcher,Banks,Knox,Ellison,Barnes,Steele,Ramsey,Kane,Porter,Slater,Vaughn,Brooks,Tillman,Drake,Easton,Frost,Gibson,Hale,Irving,Jennings,Kirkland,Lawson,Monroe,Nash,Ortega,Prescott,Quarles,Reyes,Stokes,Thorne,Underhill,Valdez,Wilder,York,Zimmer,Ashford,Bolden,Crowder,Dempsey,Fuller,Goode,Hendrix,Jett,Kealoha,Leota,Mack,Norwood,Odom,Peterman,Rawls,Speed,Tufele,Upshaw,Varner,Webb,Beaumont,Castillo,Duke,Falcone,Griggs,Hightower,Ironside,Justice,Lockett,McGraw,Neville,Payton,Redd,Savage,Trujillo,Walker,Bronson,Swift,Bell,Armstrong,Hammer'.split(',');

const POS = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'K'];
const POSN = { QB: 'Quarterback', RB: 'Running back', WR: 'Wide receiver', TE: 'Tight end', OL: 'Offensive line', DL: 'Defensive line', LB: 'Linebacker', DB: 'Defensive back', K: 'Kicker' };
const SLOTS = { QB: 1, RB: 1, WR: 3, TE: 1, OL: 3, DL: 2, LB: 2, DB: 3, K: 1 };
const STOCK = { QB: 2, RB: 2, WR: 4, TE: 1, OL: 4, DL: 3, LB: 3, DB: 4, K: 1 };
const ROSTER_MAX = 28;
// attribute -> weight in overall
const ATT = {
  QB: { arm: .28, acc: .4, mob: .12, awr: .2 }, RB: { spd: .32, elu: .28, pow: .25, hnd: .15 }, WR: { spd: .3, cat: .32, rte: .25, yac: .13 },
  TE: { cat: .34, blk: .28, spd: .2, pow: .18 }, OL: { pbk: .45, rbk: .42, ath: .13 }, DL: { rsh: .42, rst: .33, tkl: .15, spd: .1 },
  LB: { tkl: .36, cov: .26, rsh: .18, spd: .2 }, DB: { cov: .42, spd: .26, hnd: .2, tkl: .12 }, K: { pwr: .5, acc: .5 }
};
const ATTN = { arm: 'Arm strength', acc: 'Accuracy', mob: 'Mobility', awr: 'Awareness', spd: 'Speed', elu: 'Elusiveness', pow: 'Power', hnd: 'Ball security', cat: 'Catching', rte: 'Route running', yac: 'After catch', blk: 'Blocking', pbk: 'Pass block', rbk: 'Run block', ath: 'Athleticism', rsh: 'Pass rush', rst: 'Run stopping', tkl: 'Tackling', cov: 'Coverage', pwr: 'Leg power' };
const ARCH = {
  QB: { 'Cannon': { arm: 12, acc: -5, awr: -3 }, 'Field general': { acc: 7, awr: 8, mob: -10, arm: -5 }, 'Scrambler': { mob: 18, acc: -5, awr: -3 } },
  RB: { 'Burner': { spd: 9, elu: 4, pow: -14 }, 'Bruiser': { pow: 14, spd: -6, elu: -8 }, 'All-purpose': { hnd: 6, elu: 3 } },
  WR: { 'Deep threat': { spd: 9, cat: -5, rte: -4 }, 'Route technician': { rte: 10, spd: -5 }, 'Possession': { cat: 9, spd: -7, yac: 3 } },
  TE: { 'Vertical threat': { spd: 10, cat: 5, blk: -12 }, 'Road paver': { blk: 13, pow: 6, spd: -8, cat: -6 }, 'All-rounder': {} },
  OL: { 'Pass protector': { pbk: 8, rbk: -7 }, 'Road grader': { rbk: 8, pbk: -7 }, 'Technician': { ath: 8 } },
  DL: { 'Speed rusher': { rsh: 8, spd: 10, rst: -11 }, 'Run stuffer': { rst: 11, rsh: -7, spd: -8 }, 'Game wrecker': { rsh: 2, rst: 2, tkl: 3 } },
  LB: { 'Blitzer': { rsh: 14, cov: -10 }, 'Coverage backer': { cov: 11, rsh: -10, spd: 4 }, 'Enforcer': { tkl: 8, spd: -4 } },
  DB: { 'Shutdown corner': { cov: 7, hnd: -5 }, 'Ball hawk': { hnd: 12, cov: -4 }, 'Hitter': { tkl: 14, cov: -4 } },
  K: { 'Big leg': { pwr: 10, acc: -10 }, 'Automatic': { acc: 9, pwr: -9 } }
};
const TRAITS = {
  laser: ['Laser arm', 'Bullet passes fly 14% faster', ['QB']], icev: ['Ice veins', 'Pressure never hurts accuracy', ['QB']], esc: ['Escape artist', 'Breaks sacks more often', ['QB']],
  ankle: ['Ankle breaker', 'Jukes work from further out and recharge faster', ['RB', 'WR']], truck: ['Freight train', 'Breaks 15% more tackles', ['RB', 'TE']], glue: ['Vise grip', 'Almost never fumbles', ['RB', 'TE', 'QB']],
  burst: ['Afterburner', 'Sprint energy lasts 40% longer', ['RB', 'WR', 'TE']], hands: ['Glue hands', 'Catches 7% more passes', ['WR', 'TE', 'RB']], moss: ['High pointer', 'Wins contested catches', ['WR', 'TE']], jets: ['Jet shoes', 'Top speed up 4%', ['WR', 'RB', 'DB']],
  wall: ['Brick wall', 'Rushers take 25% longer to shed', ['OL']], dozer: ['Bulldozer', 'Drives run defenders back harder', ['OL', 'TE']],
  sack: ['Sack artist', 'Sheds blocks 25% faster', ['DL', 'LB']], hammer: ['Hammer', 'Forces far more fumbles', ['DL', 'LB', 'DB']], hawk: ['Thief', 'Turns more deflections into interceptions', ['DB', 'LB']], glove: ['Blanket', 'Reacts to routes faster', ['DB', 'LB']],
  auto: ['Metronome', 'Kick meter swings slower', ['K']], capt: ['Team captain', 'Lifts team morale every week', POS], iron: ['Iron man', 'Tires slowly and rarely gets hurt', POS]
};

/* ---------- playbook ---------- */
// Routes: list of [forward, outside] from the start spot. sit = stop at the end.
const ROUTES = {
  go: { p: [[45, 0]] }, fade: { p: [[7, 2], [45, 5]] }, slant: { p: [[2.5, 0], [12, -9], [20, -20]] }, quickout: { p: [[5, 0], [5.5, 9]], sit: 1 }, out: { p: [[11, 0], [12, 11]], sit: 1 },
  dig: { p: [[12, 0], [12.5, -26]] }, drag: { p: [[2.5, -3], [4, -34]] }, post: { p: [[14, 0], [40, -15]] }, corner: { p: [[12, 0], [34, 13]] }, curl: { p: [[12.5, 0], [10, -1.5]], sit: 1 }, hitch: { p: [[6.5, 0], [5.4, -.8]], sit: 1 },
  comeback: { p: [[16, 0], [13.5, 4]], sit: 1 }, seam: { p: [[8, 1], [45, 2]] }, cross: { p: [[7, -2], [14, -30]] }, flat: { p: [[1, 4], [3, 15]] }, wheel: { p: [[1, 7], [5, 12], [40, 14]] }, swing: { p: [[-1, 6], [1.5, 13], [12, 15]] },
  screen: { p: [[-.8, 1], [-1.5, 6.5]], sit: 1, delay: 1.0 }, bubble: { p: [[-1.6, 2.5], [-1.4, 5]], sit: 1 }, block: { block: 1 }, stick: { p: [[5.5, 0], [6, 3]], sit: 1 }, delay: { p: [[4, 0], [6, -4]], sit: 1, delay: .9 }, stalk: { stalk: 1 }, sluggo: { p: [[3, 0], [6, -4], [45, -3]] }, flea: { p: [[6, 0], [45, -4]] }, angle: { p: [[2, 5], [5, 6], [16, -9]] }, whip: { p: [[4, -2], [5, -3.5], [5.5, 6]], sit: 1 }
};
// Formations (forward, lateral). Offense drives toward +forward.
const OL_F = [[-.9, 0], [-1.1, -1.9], [-1.1, 1.9], [-1.4, -3.9], [-1.4, 3.9]];
const FORMS = {
  gun: { Q: [-5.5, 0], R: [-5.5, 2.4], A: [-.7, -21], B: [-.7, 21], C: [-1.4, -12], T: [-1.2, 6] },
  trips: { Q: [-5.5, 0], R: [-5.5, -2.4], A: [-.7, -20], B: [-.7, 22], C: [-1.4, 15], T: [-1.2, 8.5] },
  iform: { Q: [-2, 0], R: [-7.5, 0], A: [-.7, -19], B: [-.7, 19], C: [-1.5, -5.8], T: [-1.2, 5.8] },
  bunch: { Q: [-5.5, 0], R: [-5.5, 2.4], A: [-.7, -20], B: [-.9, 12], C: [-1.8, 10], T: [-1.8, 14] },
  goal: { Q: [-2, 0], R: [-6.5, 0], A: [-1.4, -7.6], B: [-1.4, 7.6], C: [-1.2, -5.8], T: [-1.2, 5.8] },
  spread: { Q: [-5.5, 0], R: [-1.4, 13], A: [-.7, -22], B: [-.7, 22], C: [-1.4, -13], T: [-1.2, 6.2] }
};
// r = routes for A,B,C,T,R. Runs: lane = lateral aim point.
const PLAYS = [
  { id: 'iz', cat: 'Run', n: 'Inside zone', f: 'gun', run: 1, lane: -1.2, d: 'Downhill between the guards', y: 4 },
  { id: 'powr', cat: 'Run', n: 'Power right', f: 'iform', run: 1, lane: 4.8, d: 'Extra muscle off right tackle', y: 4 },
  { id: 'dive', cat: 'Run', n: 'Goal line dive', f: 'goal', run: 1, lane: .9, d: 'Short yardage hammer', y: 2 },
  { id: 'toss', cat: 'Run', n: 'Toss sweep', f: 'iform', run: 1, lane: 13, toss: 1, d: 'Pitch it wide and win the edge', y: 5 },
  { id: 'coun', cat: 'Run', n: 'Counter left', f: 'gun', run: 1, lane: -5.5, fake: 1, d: 'Step right, cut back left', y: 5 },
  { id: 'stre', cat: 'Run', n: 'Stretch left', f: 'gun', run: 1, lane: -10, d: 'Outside zone, find the crease', y: 5 },
  { id: 'draw', cat: 'Run', n: 'Draw', f: 'spread', run: 1, lane: 0, slow: .9, R0: [-5.5, 2.4], d: 'Sell the pass, then hand it off', y: 5 },
  { id: 'slants', cat: 'Short', n: 'Slants', f: 'gun', r: ['slant', 'slant', 'hitch', 'flat', 'block'], d: 'Quick inside breaks beat man', y: 6 },
  { id: 'stick', cat: 'Short', n: 'Stick', f: 'trips', r: ['slant', 'go', 'quickout', 'stick', 'flat'], d: 'Easy completion to move chains', y: 6 },
  { id: 'mesh', cat: 'Short', n: 'Mesh', f: 'bunch', r: ['drag', 'corner', 'drag', 'curl', 'swing'], d: 'Two crossers rub off defenders', y: 7 },
  { id: 'spac', cat: 'Short', n: 'Spacing', f: 'trips', r: ['curl', 'slant', 'hitch', 'stick', 'flat'], d: 'Fill every window underneath', y: 6 },
  { id: 'texa', cat: 'Short', n: 'Texas', f: 'gun', r: ['go', 'go', 'dig', 'seam', 'angle'], d: 'Back breaks inside a linebacker', y: 8 },
  { id: 'whip', cat: 'Short', n: 'Whip', f: 'bunch', r: ['slant', 'whip', 'drag', 'corner', 'flat'], d: 'Fake in, snap back out', y: 7 },
  { id: 'outs', cat: 'Short', n: 'Quick outs', f: 'spread', r: ['quickout', 'quickout', 'seam', 'hitch', 'slant'], d: 'Work the sideline, save clock', y: 6 },
  { id: 'curls', cat: 'Medium', n: 'Curls', f: 'gun', r: ['curl', 'curl', 'seam', 'stick', 'block'], d: 'Sit down in the soft spots', y: 11 },
  { id: 'smash', cat: 'Medium', n: 'Smash', f: 'bunch', r: ['dig', 'hitch', 'corner', 'seam', 'block'], d: 'High-low beats Cover 2', y: 14 },
  { id: 'flood', cat: 'Medium', n: 'Flood right', f: 'trips', r: ['cross', 'go', 'out', 'flat', 'block'], d: 'Three levels on one side', y: 12 },
  { id: 'levels', cat: 'Medium', n: 'Levels', f: 'spread', r: ['dig', 'comeback', 'dig', 'drag', 'curl'], d: 'Stacked in-breakers beat zone', y: 12 },
  { id: 'dagg', cat: 'Medium', n: 'Dagger', f: 'gun', r: ['dig', 'comeback', 'seam', 'drag', 'block'], d: 'Clear the middle, dig behind it', y: 15 },
  { id: 'ycro', cat: 'Medium', n: 'Y cross', f: 'spread', r: ['go', 'comeback', 'corner', 'cross', 'flat'], d: 'Tight end runs clean across', y: 14 },
  { id: 'verts', cat: 'Deep', n: 'Four verticals', f: 'spread', r: ['go', 'go', 'seam', 'seam', 'delay'], d: 'Everybody goes long', y: 26 },
  { id: 'posts', cat: 'Deep', n: 'Post corner', f: 'gun', r: ['post', 'corner', 'dig', 'curl', 'block'], d: 'Two deep shots and a safety valve', y: 24 },
  { id: 'mill', cat: 'Deep', n: 'Mills', f: 'gun', r: ['post', 'go', 'dig', 'cross', 'block'], d: 'Safety bites on the dig, post wins', y: 25 },
  { id: 'slug', cat: 'Deep', n: 'Sluggo', f: 'spread', r: ['sluggo', 'sluggo', 'hitch', 'seam', 'flat'], d: 'Slant, then go. Beats a jumpy corner', y: 25 },
  { id: 'whel', cat: 'Deep', n: 'Rail shot', f: 'gun', r: ['post', 'slant', 'dig', 'drag', 'wheel'], d: 'Back sneaks up the sideline', y: 22 },
  { id: 'hail', cat: 'Deep', n: 'Hail Mary', f: 'trips', r: ['go', 'fade', 'go', 'seam', 'block'], d: 'Throw it up and pray', y: 45 },
  { id: 'pabt', cat: 'Play action', n: 'Bootleg', f: 'iform', pa: 1, roll: 9, r: ['post', 'comeback', 'cross', 'flat', 'block'], d: 'Fake left, roll right, big cushion', y: 13 },
  { id: 'papo', cat: 'Play action', n: 'PA post', f: 'gun', pa: 1, r: ['post', 'dig', 'go', 'stick', 'block'], d: 'Freeze linebackers, hit the post', y: 24 },
  { id: 'pacr', cat: 'Play action', n: 'PA deep cross', f: 'iform', pa: 1, r: ['cross', 'post', 'corner', 'flat', 'block'], d: 'Fake it, then hit the crosser in stride', y: 17 },
  { id: 'pagl', cat: 'Play action', n: 'PA goal line', f: 'goal', pa: 1, r: ['slant', 'corner', 'drag', 'flat', 'block'], d: 'Everybody expects the dive', y: 4 },
  { id: 'rbsc', cat: 'Screen', n: 'RB screen', f: 'gun', scr: 'R', r: ['go', 'dig', 'go', 'block', 'screen'], d: 'Let them rush, dump it behind', y: 7 },
  { id: 'wrsc', cat: 'Screen', n: 'Bubble screen', f: 'trips', scr: 'C', r: ['slant', 'stalk', 'bubble', 'stalk', 'block'], d: 'Get the ball in space, fast', y: 6 },
  { id: 'flea', cat: 'Trick', n: 'Flea flicker', f: 'iform', pa: 1, flea: 1, r: ['flea', 'post', 'cross', 'curl', 'block'], d: 'Hand off, pitch back, go deep', y: 30 },
  { id: 'rev', cat: 'Trick', n: 'Reverse', f: 'gun', run: 1, rev: 1, lane: 14, d: 'Receiver takes it against the grain', y: 8 },
  { id: 'hbp', cat: 'Trick', n: 'Halfback pass', f: 'iform', hbp: 1, r: ['go', 'corner', 'cross', 'flat', 'block'], d: 'Toss to the back, who can throw', y: 22 },
  { id: 'fg', cat: 'Special', n: 'Field goal', sp: 'FG', d: 'Three points on offer' },
  { id: 'punt', cat: 'Special', n: 'Punt', sp: 'PUNT', d: 'Flip the field' },
  { id: 'kneel', cat: 'Special', n: 'Kneel', sp: 'KNEEL', d: 'Burn clock safely' },
  { id: 'spike', cat: 'Special', n: 'Spike', sp: 'SPIKE', d: 'Stop the clock, lose the down' }
];
const PCATS = ['Run', 'Short', 'Medium', 'Deep', 'Play action', 'Screen', 'Trick', 'Special'];
const DPLAYS = [
  { id: 'c2', n: 'Cover 2', look: 'Two high safeties', cov: 'c2', blitz: 0, d: 'Safe against the deep ball' },
  { id: 'c3', n: 'Cover 3', look: 'Single high safety', cov: 'c3', blitz: 0, d: 'Three deep, strong vs run' },
  { id: 'man', n: 'Man press', look: 'Corners up tight', cov: 'man', press: 1, blitz: 0, d: 'Tight on every receiver' },
  { id: 'blz', n: 'Fire blitz', look: 'Linebackers creeping up', cov: 'man', blitz: 2, d: 'Six rushers, no safety net' },
  { id: 'zblz', n: 'Zone blitz', look: 'Walked-up linebacker', cov: 'c3', blitz: 1, d: 'Pressure with cover behind' },
  { id: 'stuff', n: 'Run stuff', look: 'Loaded box', cov: 'c3', box: 1, blitz: 1, d: 'Sell out to stop the run' },
  { id: 'prev', n: 'Prevent', look: 'Everybody deep', cov: 'c4', blitz: 0, d: 'Nothing over the top' }
];
const DIFFS = [
  { n: 'Rookie', aim: .42, react: 1.5, shed: .72, tk: -.14, cpu: -6, cov: 1.45, slow: .7 }, { n: 'Pro', aim: .6, react: 1.1, shed: .92, tk: -.05, cpu: 0, cov: 1.12, slow: .9 },
  { n: 'All-Pro', aim: .8, react: .9, shed: 1.08, tk: .02, cpu: 5, cov: .92, slow: 1 }, { n: 'Legend', aim: 1, react: .72, shed: 1.25, tk: .07, cpu: 10, cov: .75, slow: 1.12 }
];

/* ---------- locker room events ---------- */
// fx keys: mor (team morale), pm (player morale), fan, tok, cond, xp (player), txp (team)
const EVENTS = [
  { t: 'Late to practice', d: '{p} rolled in 40 minutes late, again. The locker room is watching how you handle it.', o: [['Bench talk', 'Fine and move on', { pm: -14, mor: 5 }], ['Laugh it off', 'Keep it light', { pm: 8, mor: -5 }], ['Extra laps', 'Run it off together', { pm: -4, cond: -5, xp: 40 }]] },
  { t: 'Radio interview', d: 'A drive-time host asks who deserves credit for how the team is playing.', o: [['Praise {p}', 'Give them the shine', { pm: 16, mor: -2 }], ['Praise the fans', 'They bring the noise', { fan: 6 }], ['Praise everybody', 'Team first', { mor: 4 }]] },
  { t: 'Commercial offer', d: 'A local car dealer wants {p} in a very loud TV commercial this week.', o: [['Do it', 'Cash and exposure', { tok: 4, fan: 3, cond: -4 }], ['Stay focused', 'No distractions', { pm: -8, mor: 3 }]] },
  { t: 'Charity day', d: 'The children\'s hospital hopes a few players can visit before the game.', o: [['Whole team goes', 'It takes a full day', { fan: 9, mor: 4, cond: -7 }], ['Send {p}', 'One star visit', { fan: 5, pm: 5 }], ['Write a check', 'Costs 2 tokens', { tok: -2, fan: 6 }]] },
  { t: 'Contract grumbles', d: '{p} told reporters they feel underpaid.', o: [['Promise to talk', 'Buy some time', { pm: 12, mor: -2 }], ['Call it out', 'Nobody is above the team', { pm: -18, mor: 4 }]] },
  { t: 'Film room breakthrough', d: '{p} found something on tape and wants to stay late with the coaches.', o: [['Stay with them', 'Big growth, tired legs', { xp: 110, cond: -4 }], ['Share with everyone', 'Team learns together', { txp: 25 }]] },
  { t: 'Team dinner', d: 'The offensive line has found an all-you-can-eat place. This could get expensive.', o: [['Pay the bill', 'Costs 3 tokens', { tok: -3, mor: 13 }], ['Split it', 'Everybody chips in', { mor: 4 }], ['Salads only', 'Discipline', { mor: -7, cond: 8 }]] },
  { t: 'Superstition', d: '{p} refuses to wash their lucky socks during the season. The smell is winning.', o: [['Respect the socks', 'Never mess with luck', { pm: 14, mor: -4 }], ['Burn the socks', 'For the greater good', { pm: -12, mor: 6 }]] },
  { t: 'Fan day', d: 'Marketing wants an open practice with autographs for thousands of fans.', o: [['Open the gates', 'Fans love it', { fan: 8, cond: -4, tok: 1 }], ['Closed practice', 'Install the game plan', { txp: 22, fan: -4 }]] },
  { t: 'Trash talk', d: 'Your next opponent said {p} is overrated. Bulletin board material.', o: [['Clap back', 'Make headlines', { fan: 5, pm: 8, mor: -2 }], ['Use it as fuel', 'Quiet fire', { mor: 6 }]] },
  { t: 'Minor knock', d: 'The trainer says {p} should sit out practice. They want to go anyway.', o: [['Rest', 'Better safe', { pcond: 25, pm: -4 }], ['Let them practise', 'Toughness counts', { xp: 60, pcond: -15 }]] },
  { t: 'New uniforms', d: 'A sponsor will pay for throwback uniforms. They are very, very bright.', o: [['Love it', 'Merch flies off shelves', { tok: 3, fan: 4, mor: -3 }], ['No thanks', 'Tradition matters', { mor: 4 }]] },
  { t: 'Rookie karaoke', d: 'Veterans demand that {p} sing at the team meeting.', o: [['Spotlight on', 'It will bond the group', { pm: 5, mor: 7 }], ['Spare them', 'Meeting starts on time', { pm: 6, mor: -3, txp: 10 }]] },
  { t: 'Documentary crew', d: 'A film crew wants all-access footage for a season.', o: [['All access', 'Fame and tokens', { tok: 5, fan: 6, mor: -8 }], ['Limited access', 'Press room only', { tok: 1, fan: 2 }]] }
];
const TIPS = ['Bullets beat tight man coverage. Touch passes drop over linebackers.', 'Juke when a defender is about two yards away, not sooner.', 'If the box is loaded, check to a screen or play action.', 'Low condition slows players down. Upgrade rehab early.', 'Trading down in the draft piles up picks when your board is flat.', 'Snow and rain mean more drops and fumbles. Run the ball.', 'Stiff-arm works head on. Spin works from the side.', 'A happy locker room plays a few rating points above itself.', 'Press C during a game to change the camera.', 'Milestones pay coins. Check the list from the home screen.', 'Mills and Sluggo punish defenders who jump short routes.', 'Losing still pays a few coins. Finish the game.'];
