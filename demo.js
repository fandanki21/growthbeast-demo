"use strict";
const byId = id => document.getElementById(id);
let zh = false, selected = 0;
const t = (en,cn) => zh ? cn : en;
const cases = [
  {query:"rose quartz pendant", impressions:4800, clicks:72, url:"/products/dawn", fact:["Pink quartz pendant, sterling silver chain","粉晶吊坠，配银链"], issue:["The page title omits the stone and product type.","页面标题没有说明宝石材质与商品类型。"], before:"Dawn | Vale Studio", after:"Dawn Rose Quartz Pendant with Silver Chain | Vale Studio", type:["Product title","商品标题"]},
  {query:"amethyst rings", impressions:3200, clicks:128, url:"/collections/violet", fact:["Six amethyst rings in one collection","同一集合含六款紫水晶戒指"],issue:["The plural query suggests comparison. Send shoppers to the collection.","复数搜索词体现比较款式的意图，适合由集合页承接。"],before:"The Violet Edit",after:"Amethyst Rings · The Violet Edit",type:["Collection heading","集合页标题"]},
  {query:"how to clean a silver chain", impressions:2000, clicks:40, url:"/journal/silver-care",fact:["The care guide recommends a soft, dry cloth for plain silver.","养护指南建议使用柔软干布擦拭素银。"],issue:["This is a care question. Add a practical opening to the guide and avoid a sales pitch.","这是养护问题。文章开头先给出操作建议，并说明适用范围。"],before:"Explore our latest collection.",after:"How to clean a silver chain: gently wipe plain silver with a soft, dry cloth. For coated chains or delicate stones, check the maker’s care instructions first.",type:["Blog introduction","博客引言"]}
];
const stages = cases.map(()=>0);
const pct = (c,i) => (100*c/i).toFixed(1)+"%";
const fmt = n => n.toLocaleString("en-US");
function block(parent,tag,content,cls){
  const el = document.createElement(tag);
  if(cls) el.className=cls;
  el.textContent=content;
  parent.append(el);
  return el;
}
function render(){
  document.documentElement.lang=zh?"zh-CN":"en";
  const labels={
    language:t("中文","English"),navDemo:t("Interactive demo","交互演示"),navArchitecture:t("Architecture & case","架构与案例"),navConsult:t("Enterprise","企业咨询"),
    intro:t("01 / Vale Studio  ·  US  ·  Sample store","01 / Vale Studio  ·  美国  ·  虚构店铺"),
    title:t("Search opportunities","搜索增长机会"),reset:t("Reset demo","重置演示"),
    explain:t("Choose a query, check the page evidence and review an edit. All figures are simulated. Nothing is published.","选一个查询词，检查页面证据并复核改写。全部数据均为模拟，操作不会发布到店铺。"),
    queries:t("Search queries","搜索查询"),source:t("28 days · Sample","28 天 · 样例"),hint:t("The numbers on the right are click-through rates. Select another row to compare intent.","右侧百分比为点击率。选择其他行可以比较搜索意图。"),
    archTitle:t("How the two environments work","两种环境如何运作"),
    boundary:t("Case study · The pendant received 72 clicks from 4,800 impressions. Its title misses the product type. A title edit is worth testing, but a traffic lift requires new observations.","模拟案例 · 吊坠页有 4,800 次展示、72 次点击。原标题缺少商品类型，值得测试改写。是否提升流量仍需采集上线后的数据。"),
    repo:t("Read the architecture notes on GitHub ↗","查看 GitHub 架构说明 ↗"),
    contact:t("Plan a custom workflow","咨询企业定制方案"),
    privacy:t("Share a general question in a public GitHub issue. Include your platform, market and goal. Keep customer data, private URLs and access details out of public posts.","可通过公开 GitHub Issue 提出咨询，描述平台、市场和目标即可。请勿提交客户资料、内部网址或任何凭证。"),
    ask:t("Open a public inquiry ↗","前往公开咨询 ↗"),sample:t("Simulated data only · Reset on reload","仅模拟数据 · 刷新后重置")
  };
  for(const [id,text] of Object.entries(labels))byId(id).textContent=text;
  const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if(owner){
    const repo = "https://github.com/"+owner[1]+"/growthbeast-demo";
    byId("repo").href=repo+"#architecture";
    byId("ask").href=repo+"/issues/new?title=Enterprise%20workflow%20inquiry&body="+encodeURIComponent(t("Platform / market / workflow goal (public information only)","平台 / 市场 / 流程目标（仅公开信息）"));
  } else {
    byId("repo").textContent=t("Read the architecture notes","查看架构说明");
    byId("ask").textContent=t("Read the local inquiry guide","查看本地咨询指引");
  }
  const map=byId("map");
  map.replaceChildren();
  for(const [name,body] of [[t("Public demo","公开演示"),t("Sample queries → page evidence → proposed edit → simulated review. Everything runs in this browser tab.","模拟查询 → 页面证据 → 改写建议 → 模拟复核。全程在浏览器中运行。")],[t("Private workspace","私有工作台"),t("Project authorization → agent workflows → review. The private system can use GSC, GA4, Semrush, Shopify, LLM services, PostgreSQL and workers, subject to configuration.","项目权限验证 → Agent 工作流 → 人工复核。私有环境依配置接入 GSC、GA4、Semrush、Shopify、LLM 服务、PostgreSQL 与后台任务。")]]){
    const lane=block(map,"div","","lane"); block(lane,"b",name); block(lane,"p",body);
  }
  const sum=key=>cases.reduce((s,c)=>s+c[key],0);
  const stats=byId("stats"); stats.replaceChildren();
  for(const [key,val] of [[t("Impressions","展示"),fmt(sum("impressions"))],[t("Clicks","点击"),fmt(sum("clicks"))],["CTR",pct(sum("clicks"),sum("impressions"))],[t("Reviewed","已复核"),stages.filter(s=>s===2).length+"/3"]]){
    const col=block(stats,"div","");block(col,"b",val);block(col,"span",key);
  }
  const rows=byId("rows");rows.replaceChildren();
  cases.forEach((c,i)=>{
    const btn=block(rows,"button","","row");
    btn.type="button";btn.setAttribute("aria-pressed",String(i===selected));
    block(btn,"span",c.query);block(btn,"strong",pct(c.clicks,c.impressions));
    block(btn,"small",fmt(c.impressions)+t(" impressions · "," 展示 · ")+c.clicks+t(" clicks"," 点击")+(stages[i]===2?t(" · Reviewed"," · 已复核"):""));
    btn.onclick=()=>{selected=i;render();rows.children[i].focus()};
  });
  const c=cases[selected], stage=stages[selected], detail=byId("detail");
  detail.replaceChildren();
  block(detail,"div",["01 / "+t("Evidence","页面证据"),"02 / "+t("Edit preview","改写预览"),"03 / "+t("Review complete · Demo","复核完成 · 模拟")][stage],"step");
  block(detail,"h3",c.type[+zh]);block(detail,"div",c.url,"path");
  function fact(key,value){
    const f=block(detail,"div","","fact");block(f,"b",key);block(f,"p",value);
  }
  fact(t("Source · Sample catalog","依据 · 模拟商品资料"),c.fact[+zh]);
  if(stage!==2)fact(t("Current copy","当前文案"),c.before);
  if(stage===0)fact(t("Opportunity","优化机会"),c.issue[+zh]);
  else fact(t("Suggested copy","建议文案"),c.after);
  if(stage===2)fact(t("Next check","后续验证"),t("No live change. After a real edit, compare clicks and CTR over matching periods.","没有执行真实修改。实际上线后，比较相同周期的点击和点击率。"));
  const next=byId("next"),back=byId("back");
  next.textContent=[t("Preview edit →","预览改写 →"),t("Approve in demo","模拟通过复核"),t("Next query →","下一个查询 →")][stage];
  back.hidden=stage===0;back.textContent=stage===2?t("Reopen review","重新复核"):t("Back","返回");
}
byId("next").onclick=()=>{if(stages[selected]===2)selected=(selected+1)%cases.length;else stages[selected]++;render()};
byId("back").onclick=()=>{stages[selected]=Math.max(0,stages[selected]-1);render()};
byId("language").onclick=()=>{zh=!zh;render()};
byId("reset").onclick=()=>{selected=0;stages.fill(0);render()};
render();
