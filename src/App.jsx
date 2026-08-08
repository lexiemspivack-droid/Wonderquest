import React, { useMemo, useState } from 'react';
import {
  Sparkles, Home, Map, Trophy, UserRound, Clock, Backpack, CheckCircle2,
  WandSparkles, Star, Plus, ChevronRight, ChevronLeft, Crown, Users, BookOpen, Brain,
  Palette, Footprints, Lightbulb, Play, CloudRain, Car, UtensilsCrossed, Rocket,
  Heart, Package, X, Check,
} from 'lucide-react';

const CSS = `
:root{font-family:'DM Sans',sans-serif;color:#182039}
*{box-sizing:border-box}
.wq{background:#f7f8fc;min-height:100vh}
.app-shell{display:flex;min-height:100vh}
.sidebar{width:250px;background:#fff;border-right:1px solid #e8e9f0;padding:25px 18px;display:flex;flex-direction:column;position:fixed;inset:0 auto 0 0}
.brand{display:flex;align-items:center;gap:11px;font:900 20px 'Nunito',sans-serif;color:#2e2b55}
.brand-mark{width:36px;height:36px;border-radius:12px;background:linear-gradient(135deg,#6c5ce7,#a66cff);display:grid;place-items:center;color:#fff;font-size:21px;box-shadow:0 6px 18px #6c5ce744}
.sidebar nav{display:grid;gap:7px;margin-top:34px}
.nav-item{border:0;background:transparent;padding:12px 13px;border-radius:12px;display:flex;gap:12px;align-items:center;font:600 14px inherit;color:#70758c;cursor:pointer;width:100%;text-align:left}
.nav-item.active{color:#5c4bd8;background:#f0edff}
.level-chip{display:flex;align-items:center;gap:10px;background:#f7f5ff;border:1px solid #e9e3ff;border-radius:14px;padding:11px 13px;margin-top:16px}
.level-chip .badge{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#ffb648,#ff8a5c);display:grid;place-items:center;font-size:16px;color:#fff;font-weight:800}
.level-chip div:last-child{display:grid;flex:1}
.level-chip strong{font-size:12px}
.level-chip .bar{margin-top:4px}
.upgrade-card{margin-top:14px;background:linear-gradient(145deg,#2f2860,#6b55cc);color:#fff;padding:18px;border-radius:18px;display:grid;gap:7px}
.upgrade-card p{font-size:12px;line-height:1.5;opacity:.8;margin:0}
.upgrade-card button{border:0;border-radius:9px;background:#fff;color:#4d3eb5;padding:9px;font-weight:700;margin-top:6px;cursor:pointer}
.parent-chip{display:flex;align-items:center;gap:10px;margin-top:auto;padding:6px}
.avatar{width:34px;height:34px;background:#ffe1ab;border-radius:50%;display:grid;place-items:center;font-weight:800}
.parent-chip div:last-child{display:grid}
.parent-chip strong{font-size:12px}
.parent-chip small{font-size:10px;color:#999}
.main{margin-left:250px;width:calc(100% - 250px)}
.page{max-width:1180px;margin:auto;padding:38px 48px 70px}
.mobile-header{display:none}
.hero-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px;gap:16px}
.eyebrow{font-size:11px;font-weight:800;letter-spacing:1.6px;color:#8c83c7;margin:0 0 7px}
.hero-header h1,.simple-header h1,.quest-hero h1{font:900 34px/1.15 'Nunito',sans-serif;margin:0;color:#26214d}
.hero-header p:not(.eyebrow),.simple-header p:not(.eyebrow){color:#777b8d;margin:7px 0 0}
.streak{display:flex;gap:11px;background:#fff;border:1px solid #ececf3;border-radius:14px;padding:11px 15px;align-items:center;box-shadow:0 4px 12px #1f245b08}
.streak span{font-size:25px}
.streak div{display:grid}
.streak strong{font-size:13px}
.streak small{font-size:11px;color:#999}
.mode-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:11px}
.mode-card{background:#fff;border:1px solid #e8e8f0;border-radius:16px;padding:16px 12px;text-align:left;color:#6b6e7d;cursor:pointer;display:grid;gap:5px;transition:.2s;position:relative}
.mode-card:hover,.mode-card.selected{border-color:#7a67e8;transform:translateY(-2px);box-shadow:0 8px 18px #5547b014;color:#5c4bd8}
.mode-card strong{font-size:13px;color:#33364d}
.mode-card small{font-size:10px;color:#999;line-height:1.4}
.mode-card .lockdot{position:absolute;top:10px;right:10px;width:7px;height:7px;border-radius:50%;background:#ffb648}
.magic-card{margin-top:24px;min-height:300px;border-radius:26px;display:grid;grid-template-columns:1.35fr .65fr;overflow:hidden;background:linear-gradient(115deg,#5144b7,#7b5ee8 55%,#9c72ef);color:#fff;box-shadow:0 18px 40px #44368a20}
.magic-copy{padding:42px}
.pill{display:inline-flex;gap:6px;align-items:center;padding:7px 10px;border-radius:999px;background:#ffffff1f;font-size:11px}
.magic-copy h2{font:900 34px 'Nunito',sans-serif;margin:15px 0 8px}
.magic-copy p{max-width:600px;color:#e7e2ff;line-height:1.6}
.tag-row{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}
.tag-row span{display:inline-flex;gap:5px;align-items:center;background:#ffffff18;border:1px solid #ffffff20;border-radius:999px;padding:6px 10px;font-size:11px}
.primary{background:#fff;color:#5144b7;border:0;border-radius:11px;padding:12px 16px;font-weight:800;display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.primary:disabled,.ghost:disabled{opacity:.58;cursor:wait}
.magic-art{position:relative;display:grid;place-items:center}
.planet{width:110px;height:110px;background:#ffffff14;border:1px solid #ffffff30;border-radius:35px;display:grid;place-items:center;font-size:60px;transform:rotate(-4deg);z-index:2}
.orbit{position:absolute;border:1px solid #ffffff25;border-radius:50%}
.orbit1{width:220px;height:220px}
.orbit2{width:310px;height:310px}
.float{position:absolute;font-size:30px}
.f1{top:45px;right:55px}
.f2{bottom:50px;left:25px}
.f3{top:85px;left:35px}
.two-col{display:grid;grid-template-columns:1.25fr .75fr;gap:20px;margin-top:22px}
.panel{background:#fff;border:1px solid #e9e9f0;border-radius:20px;padding:24px}
.section-title{display:flex;justify-content:space-between;align-items:center}
.section-title h3,.panel h3{font:800 19px 'Nunito',sans-serif;margin:0}
.text-btn,.ghost{border:0;background:transparent;color:#6c5ce7;display:flex;align-items:center;gap:3px;font-weight:700;cursor:pointer}
.recent-list{margin-top:10px}
.recent{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:12px 0;border-top:1px solid #f0f0f4}
.recent:first-child{border:0}
.recent-icon{width:40px;height:40px;border-radius:11px;background:#f5f3ff;display:grid;place-items:center;font-size:21px}
.recent div:nth-child(2){display:grid}
.recent strong{font-size:13px}
.recent small{font-size:11px;color:#999;margin-top:2px}
.recent svg{color:#71b68c}
.mini-stats{display:grid;grid-template-columns:repeat(3,1fr);margin:18px 0;border:1px solid #ededf3;border-radius:12px;overflow:hidden}
.mini-stats div{display:grid;text-align:center;padding:13px;border-right:1px solid #ededf3}
.mini-stats div:last-child{border:0}
.mini-stats strong{font:800 20px 'Nunito',sans-serif;color:#5d4ec1}
.mini-stats small{font-size:9px;color:#999}
.skill-bars{display:grid;gap:10px}
.skill>div:first-child{display:flex;justify-content:space-between;font-size:10px}
.bar,.big-bar{height:7px;background:#eeedf5;border-radius:999px;overflow:hidden;margin-top:5px}
.bar>div,.big-bar>div{height:100%;background:linear-gradient(90deg,#6c5ce7,#b77df0);border-radius:999px;transition:width .4s ease}
.level-chip .bar>div{background:linear-gradient(90deg,#ffb648,#ff8a5c)}
.quest-topbar{display:flex;justify-content:flex-end;align-items:center;gap:10px;flex-wrap:wrap}
.xp-badge{display:flex;gap:5px;align-items:center;font-size:12px;font-weight:700;background:#fff5d8;color:#9c7200;border-radius:999px;padding:7px 10px}
.source-badge{font-size:11px;font-weight:800;color:#6a5bd1;background:#f0edff;border:1px solid #ddd7ff;border-radius:999px;padding:7px 10px;margin-right:auto}
.quest-notice{margin-top:12px;background:#fff8df;border:1px solid #f0dda0;color:#705d20;border-radius:12px;padding:10px 13px;font-size:12px;line-height:1.45}
.quest-hero{display:grid;grid-template-columns:auto 1fr;gap:25px;align-items:center;background:linear-gradient(125deg,#2f2860,#6d56cb);border-radius:24px;padding:32px 36px;color:#fff;margin-top:12px}
.quest-emoji{font-size:70px}
.quest-hero h1{color:#fff}
.quest-hero p:not(.eyebrow){color:#ded8ff;line-height:1.5;margin:8px 0}
.quest-progress{background:#fff;border:1px solid #ececf1;border-radius:14px;padding:15px 18px;margin:16px 0}
.quest-progress>div:first-child{display:flex;justify-content:space-between;font-size:12px}
.activity-list{display:grid;gap:11px}
.activity{width:100%;display:grid;grid-template-columns:42px 46px 1fr auto;align-items:center;text-align:left;border:1px solid #e7e7ef;background:#fff;border-radius:16px;padding:14px 16px;cursor:pointer;transition:.2s}
.activity:hover{transform:translateX(3px);border-color:#c4bbf6}
.activity.done{opacity:.68;background:#f8fbf8}
.step{width:31px;height:31px;border-radius:50%;background:#f0edff;color:#6352d4;display:grid;place-items:center;font-weight:800}
.activity.done .step{background:#e2f6e8;color:#4e9c68}
.activity-icon{font-size:26px}
.activity-copy{display:grid}
.activity-copy small{font-size:9px;color:#8c83c7;text-transform:uppercase;font-weight:800;letter-spacing:1px}
.activity-copy strong{font-size:14px;margin-top:2px}
.activity-copy p{font-size:12px;color:#777;margin:3px 0 0}
.play{font-size:11px;font-weight:700;color:#6656d3}
.celebrate{text-align:center;background:#fff;border:1px solid #e8e8ef;border-radius:20px;padding:28px;margin-top:18px}
.celebrate h2{font:900 28px 'Nunito',sans-serif;margin:2px}
.celebrate p{color:#777}
.confetti{font-size:45px}
.simple-header{margin-bottom:24px}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px}
.metric{background:#fff;border:1px solid #e9e9f0;border-radius:18px;padding:20px;display:grid;gap:5px}
.metric-icon{color:#6c5ce7}
.metric strong{font:800 25px 'Nunito',sans-serif}
.metric span{font-size:11px;color:#999}
.skill-large-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:18px}
.skill-tile{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;border:1px solid #ededf2;border-radius:14px;padding:15px}
.skill-icon{width:40px;height:40px;border-radius:11px;background:#f3f0ff;color:#6b5bd2;display:grid;place-items:center}
.skill-tile>div:nth-child(2){display:grid}
.skill-tile small{font-size:10px;color:#999}
.skill-tile .bar{grid-column:1/-1}
.profile-card{display:flex;align-items:center;gap:20px;background:linear-gradient(120deg,#5246ba,#8265df);padding:24px;border-radius:20px;margin-bottom:18px}
.profile-avatar{font-size:50px;width:82px;height:82px;background:#ffffff20;border-radius:20px;display:grid;place-items:center}
.field-grid{display:grid;grid-template-columns:2fr 1fr;gap:12px;flex:1}
.field-grid label{display:grid;gap:5px;color:#ddd8ff;font-size:11px;font-weight:700}
.field-grid input,.field-grid select,.add-row input{border:0;border-radius:10px;padding:12px;font:inherit;color:#343448;outline:none}
.interest-row{display:flex;gap:8px;flex-wrap:wrap;margin:15px 0}
.interest-row span{background:#f0edff;color:#5f50c5;border-radius:999px;padding:7px 11px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:6px}
.interest-row span button{border:0;background:transparent;color:#9186c9;cursor:pointer;display:grid;place-items:center;padding:0}
.add-row{display:flex;gap:9px}
.add-row input{border:1px solid #e6e6ee;flex:1}
.secondary{border:1px solid #dcd7fa;background:#f5f2ff;color:#6150cb;border-radius:10px;padding:9px 13px;font-weight:700;display:flex;align-items:center;gap:6px;cursor:pointer}
.focus-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:15px}
.focus{display:flex;gap:8px;align-items:center;border:1px solid #e8e8ef;border-radius:12px;padding:12px;font-size:12px}
.focus svg{color:#65aa7c}
.focus.muted{color:#999;border-style:dashed}
.focus.muted svg{color:#999}
.field-block{margin-bottom:16px}
.field-block label{display:block;font-size:12px;font-weight:800;color:#3d3960;margin-bottom:6px}
.field-block select,.field-block input[type=text]{width:100%;border:1px solid #e3e2ee;border-radius:10px;padding:11px 12px;font:inherit;color:#33324f}
.toggle-row{display:flex;gap:10px}
.toggle-btn{flex:1;border:1px solid #e3e2ee;background:#fff;border-radius:10px;padding:10px;font-weight:700;font-size:12px;cursor:pointer;color:#6b6e7d}
.toggle-btn.on{border-color:#7a67e8;background:#f0edff;color:#5c4bd8}
.materials-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.mat-btn{border:1px solid #e3e2ee;background:#fff;border-radius:10px;padding:10px;font-size:12px;font-weight:700;cursor:pointer;color:#6b6e7d;display:flex;align-items:center;gap:7px}
.mat-btn.on{border-color:#7a67e8;background:#f0edff;color:#5c4bd8}
.onboard-shell{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 20% 15%,#efe9ff,#f7f8fc 55%)}
.onboard-card{width:100%;max-width:560px;background:#fff;border-radius:26px;border:1px solid #ececf5;box-shadow:0 24px 60px #4436601a;padding:38px 40px}
.onboard-brand{display:flex;align-items:center;gap:11px;font:900 20px 'Nunito',sans-serif;color:#2e2b55;margin-bottom:22px}
.step-dots{display:flex;gap:6px;margin-bottom:22px}
.step-dots span{height:5px;flex:1;border-radius:99px;background:#ececf5}
.step-dots span.done{background:linear-gradient(90deg,#6c5ce7,#b77df0)}
.onboard-card h2{font:900 24px 'Nunito',sans-serif;margin:0 0 6px;color:#26214d}
.onboard-card>p.sub{color:#84869a;margin:0 0 22px;font-size:13px}
.onboard-nav{display:flex;justify-content:space-between;margin-top:26px}
.skip-link{background:none;border:0;color:#a6a5bb;font-size:12px;cursor:pointer;text-decoration:underline}
.modal-overlay{position:fixed;inset:0;background:#221a4088;display:grid;place-items:center;padding:20px;z-index:50}
.modal{background:#fff;border-radius:24px;max-width:640px;width:100%;padding:34px;position:relative}
.modal-close{position:absolute;top:18px;right:18px;border:0;background:#f2f0fb;border-radius:50%;width:32px;height:32px;display:grid;place-items:center;cursor:pointer;color:#6b6e7d}
.modal h2{font:900 26px 'Nunito',sans-serif;margin:4px 0 6px;color:#26214d}
.modal>p{color:#777b8d;margin:0 0 22px}
.price-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.price-card{border:1px solid #e8e8f0;border-radius:18px;padding:20px;display:grid;gap:8px}
.price-card.best{border-color:#7a67e8;background:#faf9ff;position:relative}
.price-card .tag{position:absolute;top:-11px;right:16px;background:#6c5ce7;color:#fff;font-size:10px;font-weight:800;padding:4px 9px;border-radius:999px}
.price-card strong.amount{font:900 26px 'Nunito',sans-serif;color:#2e2b55}
.price-card small{color:#999;font-size:11px}
.price-card ul{list-style:none;padding:0;margin:6px 0;display:grid;gap:6px;font-size:12px;color:#555}
.price-card ul li{display:flex;gap:7px;align-items:flex-start}
.price-card ul li svg{color:#59b579;flex-shrink:0;margin-top:2px}
.price-card button{border:0;border-radius:10px;padding:11px;font-weight:800;cursor:pointer;background:#f0edff;color:#5c4bd8}
.price-card.best button{background:linear-gradient(120deg,#6c5ce7,#9c72ef);color:#fff}
.modal-free-note{margin-top:16px;text-align:center}
.modal-free-note button{background:none;border:0;color:#8c83c7;font-size:12px;cursor:pointer;text-decoration:underline}
@media(max-width:1000px){
  .mode-grid{grid-template-columns:repeat(3,1fr)}
  .two-col{grid-template-columns:1fr}
  .sidebar{width:210px}
  .main{margin-left:210px;width:calc(100% - 210px)}
  .page{padding:30px}
  .magic-card{grid-template-columns:1fr}
  .magic-art{display:none}
  .price-grid{grid-template-columns:1fr}
}
@media(max-width:720px){
  .sidebar{display:none}
  .main{margin:0;width:100%}
  .mobile-header{display:flex;background:#fff;padding:16px 20px;border-bottom:1px solid #eee}
  .page{padding:22px 16px 60px}
  .hero-header{align-items:flex-start;gap:12px}
  .streak{display:none}
  .hero-header h1,.simple-header h1,.quest-hero h1{font-size:26px}
  .mode-grid{grid-template-columns:repeat(2,1fr)}
  .magic-copy{padding:28px 22px}
  .magic-copy h2{font-size:26px}
  .quest-hero{grid-template-columns:1fr;padding:25px}
  .quest-emoji{font-size:48px}
  .activity{grid-template-columns:35px 38px 1fr}
  .play{display:none}
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  .skill-large-grid,.focus-grid{grid-template-columns:1fr}
  .profile-card{align-items:flex-start;flex-direction:column}
  .field-grid{width:100%}
  .quest-topbar{justify-content:flex-start}
  .source-badge{order:3;width:100%;text-align:center;margin-right:0}
  .onboard-card{padding:28px 22px}
  .materials-grid{grid-template-columns:repeat(2,1fr)}
}
`;

const INTEREST_OPTIONS = ['Dinosaurs', 'Space', 'Animals', 'Princesses', 'Superheroes', 'Vehicles', 'Ocean', 'Pirates', 'Magic', 'Sports', 'Bugs', 'Robots'];
const READING_LEVELS = ['Not reading yet', 'Learning letter sounds', 'Sounding out simple words', 'Reading short sentences', 'Reading fluently'];
const MATERIAL_OPTIONS = ['Blocks', 'Cardboard boxes', 'Art supplies', 'Playdough', 'Stuffed animals', 'Balls', 'Chalk', 'Kitchen items', 'Dress-up clothes', 'Books', 'Tape', 'Outdoor space'];

const MODES = [
  { key: '20min', label: 'I need 20 minutes', icon: Clock, desc: 'Independent activity', minutes: 20 },
  { key: 'inside', label: "We're stuck inside", icon: Home, desc: 'Indoor adventure', minutes: 20 },
  { key: 'walk', label: "We're going for a walk", icon: Footprints, desc: 'Neighborhood quest', minutes: 25 },
  { key: 'restaurant', label: "We're at a restaurant", icon: UtensilsCrossed, desc: 'Quiet table activity', minutes: 10 },
  { key: 'driving', label: "We're driving", icon: Car, desc: 'No-screen car game', minutes: 15 },
  { key: 'rainy', label: "It's raining", icon: CloudRain, desc: 'Rainy-day challenge', minutes: 20 },
  { key: 'sibling', label: 'Both kids are bored', icon: Users, desc: 'Sibling cooperative mission', minutes: 25 },
  { key: 'space', label: 'Teach about space', icon: Rocket, desc: 'Multi-day space adventure', minutes: 20 },
  { key: 'grandma', label: 'Grandma is visiting', icon: Heart, desc: 'Grandparent + child activity', minutes: 20 },
  { key: 'boxes', label: 'We have cardboard boxes', icon: Package, desc: 'Box-building mission', minutes: 25 },
];

const LEVEL_TITLES = ['Curious Beginner', 'Backyard Explorer', 'Junior Detective', 'Adventure Apprentice', 'Quest Ranger', 'Master Explorer', 'Wonder Champion'];
function levelInfo(xp) {
  const level = Math.min(Math.floor(xp / 250) + 1, 99);
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  const into = xp % 250;
  return { level, title, pct: Math.round((into / 250) * 100) };
}

const FREE_QUEST_LIMIT = 3;

const questTemplates = [
  {
    title: 'The Case of the Missing Moon Rock', theme: 'Space Detective', minutes: 20, xp: 120, icon: '🌙',
    intro: 'A moon rock vanished from Mission Control. Your home is now the space station, and only your junior astronaut can crack the clues.',
    activities: [
      { icon: '🔎', title: 'Color Scan', text: 'Find 4 silver, gray, or shiny objects around the room.', skill: 'Observation' },
      { icon: '🔢', title: 'Fuel Count', text: 'Collect 3 soft items and 2 hard items. How many pieces of cargo do you have?', skill: 'Math' },
      { icon: '🔤', title: 'Alien Code', text: 'Find something that starts with M. Say the sound together three times.', skill: 'Literacy' },
      { icon: '🧱', title: 'Lunar Lander', text: 'Build a platform that can hold one stuffed animal without tipping.', skill: 'Engineering' },
      { icon: '🎨', title: 'Mission Patch', text: 'Draw your astronaut badge and name your mission.', skill: 'Creativity' },
    ],
  },
  {
    title: 'Dino Rescue Headquarters', theme: 'Dinosaur Rescue', minutes: 15, xp: 90, icon: '🦕',
    intro: 'Three baby dinosaurs wandered away from the herd. Complete each rescue challenge to bring them home.',
    activities: [
      { icon: '🐾', title: 'Track the Herd', text: 'Take 10 giant dinosaur steps, counting each one out loud.', skill: 'Math + Movement' },
      { icon: '🥚', title: 'Egg Sort', text: 'Gather 6 small objects and sort them into two groups.', skill: 'Logic' },
      { icon: '📚', title: 'Dino Sound', text: 'Name 3 words that start with the same sound as "dinosaur."', skill: 'Literacy' },
      { icon: '🌿', title: 'Build a Habitat', text: 'Use pillows, paper, or blocks to make a safe dinosaur habitat.', skill: 'Design' },
    ],
  },
  {
    title: 'The Great Teddy Treasure Hunt', theme: 'Home Adventure', minutes: 25, xp: 150, icon: '🧸',
    intro: 'Teddy left a treasure map, but every clue must be solved with counting, movement, imagination, and teamwork.',
    activities: [
      { icon: '🗺️', title: 'Map Maker', text: 'Draw a simple map of one room and mark where Teddy is hiding.', skill: 'Spatial Thinking' },
      { icon: '🟥', title: 'Red Alert', text: 'Find 5 red things and line them up smallest to largest.', skill: 'Sorting' },
      { icon: '🏗️', title: 'Bridge Builder', text: 'Build a bridge from 8 blocks or household objects.', skill: 'Engineering' },
      { icon: '💬', title: 'Story Clue', text: 'Invent one sentence explaining how Teddy lost the treasure.', skill: 'Language' },
    ],
  },
];

function extractJson(text) {
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start < 0 || end < 0) throw new Error('No JSON object found.');
  return JSON.parse(cleaned.slice(start, end + 1));
}

function validateQuest(q) {
  if (!q || typeof q !== 'object') throw new Error('Invalid quest object.');
  for (const key of ['title', 'theme', 'icon', 'intro']) {
    if (typeof q[key] !== 'string' || !q[key].trim()) throw new Error(`Missing ${key}.`);
  }
  if (!Number.isFinite(Number(q.minutes))) throw new Error('Invalid minutes.');
  if (!Number.isFinite(Number(q.xp))) throw new Error('Invalid xp.');
  if (!Array.isArray(q.activities) || q.activities.length < 4 || q.activities.length > 6) {
    throw new Error('Quest must contain 4-6 activities.');
  }
  for (const activity of q.activities) {
    for (const key of ['icon', 'title', 'text', 'skill']) {
      if (typeof activity[key] !== 'string' || !activity[key].trim()) throw new Error(`Activity missing ${key}.`);
    }
  }
  return { ...q, minutes: Number(q.minutes), xp: Number(q.xp) };
}

const SYSTEM_PROMPT = `You design WonderQuest activities for parents and children ages 3-8. The product turns learning into real-world imaginative missions and intentionally minimizes screen time. Return ONLY valid JSON, no markdown.

Safety rules: activities must be age-appropriate; use only materials the parent said are available; avoid choking hazards, fire, sharp tools, medications, chemicals, climbing, unsupervised cooking, roads, water hazards, or anything requiring the child to leave a safe supervised area. Never diagnose, rank, or label a child's ability. Do not request personal information.

Personalization rules: weave in the child's stated interests as the story's theme. Respect the child's reading ability - if they are not yet reading, missions should not require reading; if they are learning letter sounds, keep any reading mission to a single sound or letter; scale up only for fluent readers. Only reference materials the parent listed as available at home, plus generic "found around the house" items. If siblings are joining, include at least one mission that needs both kids working together. Match the situation described by the selected mode (e.g. quiet and low-motion for a restaurant, no materials needed for a car ride, physical and expansive for outdoors). Quietly reinforce any stated skill-focus areas without turning the quest into a worksheet.

Quest rules: create one cohesive story with 4-6 short missions blending at least 3 learning domains (math, literacy, engineering/building, creativity, movement, or observation). Keep instructions parent-friendly and concrete. Invent an original theme inspired by the child's interests without copying copyrighted characters.

JSON schema: {"title":string,"theme":string,"minutes":number,"xp":number,"icon":string,"intro":string,"activities":[{"icon":string,"title":string,"text":string,"skill":string}]}`;

async function generateWithClaude(family, mode) {
  const modeInfo = MODES.find((m) => m.key === mode) || MODES[0];
  const child = family.child;
  const prompt = {
    child: {
      name: String(child.name || 'Explorer').slice(0, 40),
      age: Number(child.age || 5),
      interests: (child.interests || []).slice(0, 8),
      reading_ability: child.readingLevel || 'Sounding out simple words',
      skill_focus: (child.skills || []).slice(0, 8),
    },
    siblings_joining: Boolean(family.hasSiblings),
    materials_available_at_home: (family.materials || []).slice(0, 15),
    situation: modeInfo.label,
    situation_hint: modeInfo.desc,
    target_minutes: modeInfo.minutes,
  };

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1400,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: JSON.stringify(prompt) }],
    }),
  });
  if (!response.ok) throw new Error(`Quest service returned ${response.status}.`);
  const message = await response.json();
  const text = (message.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n');
  return validateQuest(extractJson(text));
}

const defaultFamily = {
  child: { name: '', age: 5, interests: [], readingLevel: '', skills: [] },
  hasSiblings: false,
  materials: [],
};

export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [family, setFamily] = useState(defaultFamily);

  const [screen, setScreen] = useState('home');
  const [quest, setQuest] = useState(questTemplates[0]);
  const [completed, setCompleted] = useState([]);
  const [mode, setMode] = useState('20min');
  const [loadingQuest, setLoadingQuest] = useState(false);
  const [questError, setQuestError] = useState('');
  const [questSource, setQuestSource] = useState('demo');
  const [xp, setXp] = useState(1240);
  const [questsUsed, setQuestsUsed] = useState(0);
  const [showUpgrade, setShowUpgrade] = useState(false);

  const completion = quest.activities.length
    ? Math.round((completed.length / quest.activities.length) * 100)
    : 0;

  const lvl = levelInfo(xp);
  const stats = useMemo(() => ({ streak: 6, quests: 18 + (completion === 100 ? 1 : 0), xp }), [completion, xp]);

  async function generateQuest(forceLocal) {
    if (loadingQuest) return;
    if (!forceLocal && questsUsed >= FREE_QUEST_LIMIT) {
      setShowUpgrade(true);
      return;
    }
    setLoadingQuest(true);
    setQuestError('');
    try {
      if (forceLocal) throw new Error('local');
      const generated = await generateWithClaude(family, mode);
      setQuest(generated);
      setQuestSource('claude');
      setQuestsUsed((n) => n + 1);
    } catch (error) {
      const modeInfo = MODES.find((m) => m.key === mode) || MODES[0];
      const fallback = questTemplates[Math.floor(Math.random() * questTemplates.length)];
      setQuest({
        ...fallback,
        minutes: modeInfo.minutes,
        intro: `${fallback.intro} This version is tuned for ${family.child.name || 'your explorer'}.`,
      });
      setQuestSource('local-fallback');
      if (!forceLocal) setQuestError('Could not reach the quest generator, so WonderQuest loaded a safe demo adventure.');
    } finally {
      setCompleted([]);
      setScreen('quest');
      setLoadingQuest(false);
    }
  }

  function toggleActivity(i) {
    setCompleted((prev) => {
      const has = prev.includes(i);
      setXp((x) => x + (has ? -20 : 20));
      return has ? prev.filter((x) => x !== i) : [...prev, i];
    });
  }

  if (!onboarded) {
    return (
      <div className="wq"><style>{CSS}</style>
        <Onboarding family={family} setFamily={setFamily} onDone={() => setOnboarded(true)} />
      </div>
    );
  }

  return (
    <div className="wq">
      <style>{CSS}</style>
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} onContinueFree={() => { setShowUpgrade(false); generateQuest(true); }} />}
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand"><div className="brand-mark">W</div><span>WonderQuest</span></div>
          <nav>
            <Nav icon={<Home size={19} />} label="Home" active={screen === 'home'} onClick={() => setScreen('home')} />
            <Nav icon={<Map size={19} />} label="My Quests" active={screen === 'quest'} onClick={() => setScreen('quest')} />
            <Nav icon={<Trophy size={19} />} label="Progress" active={screen === 'progress'} onClick={() => setScreen('progress')} />
            <Nav icon={<UserRound size={19} />} label="Child Profile" active={screen === 'profile'} onClick={() => setScreen('profile')} />
          </nav>
          <div className="level-chip">
            <div className="badge">{lvl.level}</div>
            <div><strong>{lvl.title}</strong><div className="bar"><div style={{ width: `${lvl.pct}%` }} /></div></div>
          </div>
          <div className="upgrade-card">
            <Crown size={26} />
            <strong>WonderQuest Plus</strong>
            <p>{Math.max(FREE_QUEST_LIMIT - questsUsed, 0)} free personalized quest{FREE_QUEST_LIMIT - questsUsed === 1 ? '' : 's'} left this month.</p>
            <button onClick={() => setShowUpgrade(true)}>View membership</button>
          </div>
          <div className="parent-chip"><div className="avatar">P</div><div><strong>Parent account</strong><small>Free plan</small></div></div>
        </aside>

        <main className="main">
          <div className="mobile-header"><div className="brand"><div className="brand-mark">W</div><span>WonderQuest</span></div></div>
          {screen === 'home' && (
            <HomeScreen family={family} stats={stats} mode={mode} setMode={setMode} generateQuest={() => generateQuest(false)} setScreen={setScreen} loadingQuest={loadingQuest} questsUsed={questsUsed} />
          )}
          {screen === 'quest' && (
            <QuestScreen quest={quest} family={family} completed={completed} completion={completion} toggleActivity={toggleActivity} generateQuest={() => generateQuest(false)} loadingQuest={loadingQuest} questError={questError} questSource={questSource} />
          )}
          {screen === 'progress' && <ProgressScreen family={family} stats={stats} lvl={lvl} />}
          {screen === 'profile' && <ProfileScreen family={family} setFamily={setFamily} />}
        </main>
      </div>
    </div>
  );
}

function Nav({ icon, label, active, onClick }) {
  return <button className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>{icon}<span>{label}</span></button>;
}

function HomeScreen({ family, stats, mode, setMode, generateQuest, setScreen, loadingQuest, questsUsed }) {
  const child = family.child;
  const modeInfo = MODES.find((m) => m.key === mode) || MODES[0];
  return (
    <div className="page">
      <header className="hero-header">
        <div>
          <p className="eyebrow">TODAY'S ADVENTURE</p>
          <h1>Ready for a little wonder, {child.name || 'explorer'}? ✨</h1>
          <p>Tell us what's happening right now. We'll turn it into a learning adventure.</p>
        </div>
        <div className="streak"><span>🔥</span><div><strong>{stats.streak} day streak</strong><small>Best: 9 days</small></div></div>
      </header>

      <section className="mode-grid">
        {MODES.map((m) => {
          const Icon = m.icon;
          const disabled = m.key === 'boxes' && !(family.materials || []).includes('Cardboard boxes');
          const disabledSibling = m.key === 'sibling' && !family.hasSiblings;
          return (
            <button key={m.key} className={`mode-card ${mode === m.key ? 'selected' : ''}`} onClick={() => setMode(m.key)}>
              {(disabled || disabledSibling) && <span className="lockdot" title="Update your profile to tailor this mode" />}
              <Icon size={22} /><strong>{m.label}</strong><small>{m.desc}</small>
            </button>
          );
        })}
      </section>

      <section className="magic-card">
        <div className="magic-copy">
          <span className="pill"><WandSparkles size={15} /> Personalized for {child.name || 'your explorer'}</span>
          <h2>{modeInfo.desc} is ready.</h2>
          <p>
            Built around {(child.interests || []).slice(0, 2).join(' + ') || 'their interests'}, tuned to "{modeInfo.label}," with math,
            reading, movement, and imagination mixed in.
          </p>
          <div className="tag-row"><span>Age {child.age}</span><span>~{modeInfo.minutes} min</span><span>{questsUsed}/{FREE_QUEST_LIMIT} free used</span></div>
          <button className="primary" onClick={generateQuest} disabled={loadingQuest}>
            <Sparkles size={18} /> {loadingQuest ? 'Claude is creating…' : 'Create this quest'}
          </button>
        </div>
        <div className="magic-art">
          <div className="orbit orbit1" /><div className="orbit orbit2" />
          <div className="planet">🚀</div>
          <span className="float f1">⭐</span><span className="float f2">🧠</span><span className="float f3">🔤</span>
        </div>
      </section>

      <section className="two-col">
        <div className="panel">
          <div className="section-title">
            <div><p className="eyebrow">RECENT ADVENTURES</p><h3>Keep the story going</h3></div>
            <button className="text-btn" onClick={() => setScreen('quest')}>See all <ChevronRight size={16} /></button>
          </div>
          <div className="recent-list">
            <Recent icon="🦕" title="Dino Rescue Headquarters" meta="4 activities • 90 XP" />
            <Recent icon="🌈" title="The Rainbow Collector" meta="5 activities • 110 XP" />
            <Recent icon="🏗️" title="Tiny City Architect" meta="4 activities • 100 XP" />
          </div>
        </div>
        <div className="panel progress-panel">
          <p className="eyebrow">THIS WEEK</p>
          <h3>Curiosity in motion</h3>
          <div className="mini-stats"><Stat n="18" label="Quests" /><Stat n="6" label="Days active" /><Stat n="1.2k" label="XP earned" /></div>
          <div className="skill-bars">
            <Skill label="Creative thinking" value={84} />
            <Skill label="Early math" value={72} />
            <Skill label="Language" value={66} />
          </div>
        </div>
      </section>
    </div>
  );
}

function Recent({ icon, title, meta }) {
  return <div className="recent"><div className="recent-icon">{icon}</div><div><strong>{title}</strong><small>{meta}</small></div><CheckCircle2 size={19} /></div>;
}
function Stat({ n, label }) { return <div><strong>{n}</strong><small>{label}</small></div>; }
function Skill({ label, value }) {
  return <div className="skill"><div><span>{label}</span><span>{value}%</span></div><div className="bar"><div style={{ width: `${value}%` }} /></div></div>;
}

function QuestScreen({ quest, family, completed, completion, toggleActivity, generateQuest, loadingQuest, questError, questSource }) {
  const child = family.child;
  return (
    <div className="page quest-page">
      <div className="quest-topbar">
        <span className="source-badge">{questSource === 'claude' ? '✨ Generated by Claude' : '🛡️ Safe demo quest'}</span>
        <button className="ghost" onClick={generateQuest} disabled={loadingQuest}><Sparkles size={17} /> {loadingQuest ? 'Creating…' : 'New quest'}</button>
        <div className="xp-badge"><Star size={16} /> +{quest.xp} XP</div>
      </div>
      {questError && <div className="quest-notice">{questError}</div>}
      <section className="quest-hero">
        <div className="quest-emoji">{quest.icon}</div>
        <div>
          <p className="eyebrow">TODAY'S {quest.theme.toUpperCase()}</p>
          <h1>{quest.title}</h1>
          <p>{quest.intro}</p>
          <div className="tag-row">
            <span><Clock size={14} />{quest.minutes} min</span>
            <span><UserRound size={14} />Age {child.age}</span>
            <span><Backpack size={14} />Uses what you have</span>
          </div>
        </div>
      </section>
      <div className="quest-progress">
        <div><strong>{completed.length} of {quest.activities.length} missions complete</strong><span>{completion}%</span></div>
        <div className="big-bar"><div style={{ width: `${completion}%` }} /></div>
      </div>
      <div className="activity-list">
        {quest.activities.map((a, i) => (
          <button key={a.title + i} className={`activity ${completed.includes(i) ? 'done' : ''}`} onClick={() => toggleActivity(i)}>
            <div className="step">{completed.includes(i) ? <CheckCircle2 size={22} /> : i + 1}</div>
            <div className="activity-icon">{a.icon}</div>
            <div className="activity-copy"><small>{a.skill}</small><strong>{a.title}</strong><p>{a.text}</p></div>
            <div className="play">{completed.includes(i) ? 'Done' : <Play size={17} />}</div>
          </button>
        ))}
      </div>
      {completion === 100 && (
        <section className="celebrate">
          <div className="confetti">🎉</div>
          <h2>Quest complete!</h2>
          <p>{child.name || 'Your explorer'} explored, built, counted, imagined, and earned {quest.xp} XP.</p>
          <button className="primary" onClick={generateQuest}>Start another adventure</button>
        </section>
      )}
    </div>
  );
}

function ProgressScreen({ family, stats, lvl }) {
  const child = family.child;
  return (
    <div className="page">
      <header className="simple-header">
        <p className="eyebrow">LEARNING WITHOUT WORKSHEETS</p>
        <h1>{child.name || 'Your explorer'}'s progress</h1>
        <p>See the skills growing underneath all that play.</p>
      </header>
      <div className="stats-grid">
        <Metric icon={<Map />} value={stats.quests} label="Quests completed" />
        <Metric icon={<Star />} value={stats.xp} label="Total XP" />
        <Metric icon={<Trophy />} value={`Lvl ${lvl.level}`} label={lvl.title} />
        <Metric icon={<Sparkles />} value={`${stats.streak} days`} label="Current streak" />
      </div>
      <section className="panel">
        <p className="eyebrow">SKILL GROWTH</p>
        <h3>What we've been practicing</h3>
        <div className="skill-large-grid">
          <SkillTile icon={<Brain />} name="Problem solving" level="Explorer" p={82} />
          <SkillTile icon={<BookOpen />} name="Early literacy" level="Growing" p={68} />
          <SkillTile icon={<Lightbulb />} name="Early math" level="Growing" p={73} />
          <SkillTile icon={<Palette />} name="Creative thinking" level="Explorer" p={88} />
        </div>
      </section>
    </div>
  );
}
function Metric({ icon, value, label }) { return <div className="metric"><div className="metric-icon">{icon}</div><strong>{value}</strong><span>{label}</span></div>; }
function SkillTile({ icon, name, level, p }) {
  return <div className="skill-tile"><div className="skill-icon">{icon}</div><div><strong>{name}</strong><small>{level}</small></div><div className="bar"><div style={{ width: `${p}%` }} /></div></div>;
}

function ProfileScreen({ family, setFamily }) {
  const child = family.child;
  const [interest, setInterest] = useState('');
  function setChild(patch) { setFamily({ ...family, child: { ...child, ...patch } }); }
  function addInterest(val) {
    const v = (val || interest).trim();
    if (v && !child.interests.includes(v)) setChild({ interests: [...child.interests, v] });
    setInterest('');
  }
  function removeInterest(v) { setChild({ interests: child.interests.filter((x) => x !== v) }); }
  function toggleMaterial(m) {
    const has = family.materials.includes(m);
    setFamily({ ...family, materials: has ? family.materials.filter((x) => x !== m) : [...family.materials, m] });
  }
  return (
    <div className="page">
      <header className="simple-header">
        <p className="eyebrow">PERSONALIZATION</p>
        <h1>{child.name || 'Your explorer'}'s world</h1>
        <p>The more WonderQuest knows, the better each adventure fits.</p>
      </header>
      <section className="profile-card">
        <div className="profile-avatar">🧒</div>
        <div className="field-grid">
          <label>First name<input value={child.name} onChange={(e) => setChild({ name: e.target.value })} /></label>
          <label>Age
            <select value={child.age} onChange={(e) => setChild({ age: Number(e.target.value) })}>
              {[3, 4, 5, 6, 7, 8].map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="panel">
        <div className="section-title"><div><p className="eyebrow">INTERESTS</p><h3>What lights them up?</h3></div></div>
        <div className="interest-row">
          {child.interests.map((x) => <span key={x}>{x}<button onClick={() => removeInterest(x)}><X size={12} /></button></span>)}
        </div>
        <div className="add-row">
          <input placeholder="Add an interest..." value={interest} onChange={(e) => setInterest(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addInterest()} />
          <button className="secondary" onClick={() => addInterest()}><Plus size={17} /> Add</button>
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">READING ABILITY</p>
        <h3>Where they are today</h3>
        <div className="field-block" style={{ marginTop: 14 }}>
          <select value={child.readingLevel} onChange={(e) => setChild({ readingLevel: e.target.value })}>
            <option value="">Select one...</option>
            {READING_LEVELS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">SIBLINGS</p>
        <h3>Will another kid ever join?</h3>
        <div className="toggle-row" style={{ marginTop: 14 }}>
          <button className={`toggle-btn ${family.hasSiblings ? 'on' : ''}`} onClick={() => setFamily({ ...family, hasSiblings: true })}>Yes, sometimes</button>
          <button className={`toggle-btn ${!family.hasSiblings ? 'on' : ''}`} onClick={() => setFamily({ ...family, hasSiblings: false })}>Just one child</button>
        </div>
      </section>

      <section className="panel">
        <p className="eyebrow">AT HOME</p>
        <h3>What's around to play with</h3>
        <div className="materials-grid" style={{ marginTop: 14 }}>
          {MATERIAL_OPTIONS.map((m) => (
            <button key={m} className={`mat-btn ${family.materials.includes(m) ? 'on' : ''}`} onClick={() => toggleMaterial(m)}>
              {family.materials.includes(m) && <Check size={14} />} {m}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function Onboarding({ family, setFamily, onDone }) {
  const [step, setStep] = useState(0);
  const totalSteps = 5;
  const child = family.child;
  function setChild(patch) { setFamily({ ...family, child: { ...child, ...patch } }); }
  function toggleInterest(v) {
    const has = child.interests.includes(v);
    setChild({ interests: has ? child.interests.filter((x) => x !== v) : [...child.interests, v] });
  }
  function toggleMaterial(m) {
    const has = family.materials.includes(m);
    setFamily({ ...family, materials: has ? family.materials.filter((x) => x !== m) : [...family.materials, m] });
  }
  function skipToDemo() {
    setFamily({
      child: { name: 'Milo', age: 5, interests: ['Dinosaurs', 'Space', 'Building'], readingLevel: 'Learning letter sounds', skills: ['Counting to 20', 'Letter sounds'] },
      hasSiblings: true,
      materials: ['Blocks', 'Cardboard boxes', 'Art supplies', 'Stuffed animals'],
    });
    onDone();
  }
  const canNext = [
    Boolean(child.name.trim()),
    child.interests.length > 0,
    Boolean(child.readingLevel),
    true,
    family.materials.length > 0,
  ];

  return (
    <div className="onboard-shell">
      <div className="onboard-card">
        <div className="onboard-brand"><div className="brand-mark">W</div><span>WonderQuest</span></div>
        <div className="step-dots">{Array.from({ length: totalSteps }).map((_, i) => <span key={i} className={i <= step ? 'done' : ''} />)}</div>

        {step === 0 && (
          <>
            <h2>Let's set up your explorer</h2>
            <p className="sub">A quick profile so every quest fits your child.</p>
            <div className="field-block">
              <label>Child's first name</label>
              <input type="text" placeholder="e.g. Milo" value={child.name} onChange={(e) => setChild({ name: e.target.value })} />
            </div>
            <div className="field-block">
              <label>Age</label>
              <select value={child.age} onChange={(e) => setChild({ age: Number(e.target.value) })}>
                {[3, 4, 5, 6, 7, 8].map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2>What lights them up?</h2>
            <p className="sub">Pick a few interests — tomorrow's quest theme comes from these.</p>
            <div className="materials-grid">
              {INTEREST_OPTIONS.map((i) => (
                <button key={i} className={`mat-btn ${child.interests.includes(i) ? 'on' : ''}`} onClick={() => toggleInterest(i)}>
                  {child.interests.includes(i) && <Check size={14} />} {i}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2>How's their reading going?</h2>
            <p className="sub">This keeps every mission at the right level — never too easy, never frustrating.</p>
            <div className="field-block">
              {READING_LEVELS.map((r) => (
                <button key={r} className={`mat-btn ${child.readingLevel === r ? 'on' : ''}`} style={{ width: '100%', marginBottom: 8, justifyContent: 'flex-start' }} onClick={() => setChild({ readingLevel: r })}>
                  {child.readingLevel === r && <Check size={14} />} {r}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2>Any siblings joining in?</h2>
            <p className="sub">We'll unlock cooperative missions built for two.</p>
            <div className="toggle-row">
              <button className={`toggle-btn ${family.hasSiblings ? 'on' : ''}`} onClick={() => setFamily({ ...family, hasSiblings: true })}>Yes, sometimes</button>
              <button className={`toggle-btn ${!family.hasSiblings ? 'on' : ''}`} onClick={() => setFamily({ ...family, hasSiblings: false })}>Just one child</button>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h2>What's around the house?</h2>
            <p className="sub">Quests only ever ask for things you actually have.</p>
            <div className="materials-grid">
              {MATERIAL_OPTIONS.map((m) => (
                <button key={m} className={`mat-btn ${family.materials.includes(m) ? 'on' : ''}`} onClick={() => toggleMaterial(m)}>
                  {family.materials.includes(m) && <Check size={14} />} {m}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="onboard-nav">
          {step > 0 ? <button className="secondary" onClick={() => setStep((s) => s - 1)}><ChevronLeft size={16} /> Back</button> : <span />}
          {step < totalSteps - 1 ? (
            <button className="secondary" style={{ background: '#6c5ce7', color: '#fff', border: 0 }} disabled={!canNext[step]} onClick={() => setStep((s) => s + 1)}>Next <ChevronRight size={16} /></button>
          ) : (
            <button className="secondary" style={{ background: '#6c5ce7', color: '#fff', border: 0 }} disabled={!canNext[step]} onClick={onDone}>Start adventuring <Sparkles size={16} /></button>
          )}
        </div>
        <div className="modal-free-note"><button className="skip-link" onClick={skipToDemo}>Skip and use a demo profile</button></div>
      </div>
    </div>
  );
}

function UpgradeModal({ onClose, onContinueFree }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={16} /></button>
        <span className="pill" style={{ background: '#f0edff', color: '#6c5ce7' }}><Crown size={14} /> WonderQuest Plus</span>
        <h2>You've used your free quests this month</h2>
        <p>Upgrade for an endless supply of personalized adventures — never the same quest twice.</p>
        <div className="price-grid">
          <div className="price-card">
            <span className="eyebrow">MONTHLY</span>
            <strong className="amount">$8.99<small style={{ fontWeight: 600 }}>/mo</small></strong>
            <ul>
              <li><Check size={14} /> Unlimited personalized quests</li>
              <li><Check size={14} /> Multiple child profiles</li>
              <li><Check size={14} /> Progress tracking & printables</li>
            </ul>
            <button>Choose monthly</button>
          </div>
          <div className="price-card best">
            <span className="tag">BEST VALUE</span>
            <span className="eyebrow">ANNUAL</span>
            <strong className="amount">$69<small style={{ fontWeight: 600 }}>/yr</small></strong>
            <ul>
              <li><Check size={14} /> Everything in Monthly</li>
              <li><Check size={14} /> ~35% cheaper than paying monthly</li>
              <li><Check size={14} /> Family membership for the whole crew</li>
            </ul>
            <button>Choose annual</button>
          </div>
        </div>
        <div className="modal-free-note"><button onClick={onContinueFree}>Not now — give us a safe demo quest instead</button></div>
      </div>
    </div>
  );
}
