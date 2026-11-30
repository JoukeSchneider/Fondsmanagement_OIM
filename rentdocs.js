/* rentdocs.js — pdfmake-documentdefinities voor huurnota + indexatiebrief.
   Alles in een eigen scope; exposeert enkel window.rentdocs (browser) / module.exports (node). */
(function(){
"use strict";
const MND=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
function nl(x){const n=Math.round(Number(x)*100)/100;return n.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});}
function nl2(x){return Number(x).toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});}
function datum(d){return `${d.getDate()} ${MND[d.getMonth()]} ${d.getFullYear()}`;}

const SJE={naam:"Stichting Juridisch Eigenaar Orange IM Parkeerfonds I",adres:"Wibautstraat 137h, 1097 DN te Amsterdam",
  iban:"NL98 ABNA 0147 8649 17",bic:"ABNANL2A",kvk:"97203343",btw:"NL867949533B01",contact:"parkeerfondsen@orangeim.nl"};
const CLR_ORANGE="#E8491D";

function footer(){return function(){return {margin:[0,0,0,20],columns:[{width:'*',text:''},
  {width:135,stack:[{text:'—',color:CLR_ORANGE},
    {text:'Stichting Juridisch Eigenaar\nOrange IM Parkeerfonds I\nWibautstraat 137-H,\n1097 DN Amsterdam,\nThe Netherlands',color:CLR_ORANGE,fontSize:8,margin:[0,2,0,4]},
    {text:'—',color:CLR_ORANGE},{text:'OrangeIM.nl',color:CLR_ORANGE,fontSize:8,margin:[0,2,0,6]},
    {text:'Chamber of Commerce '+SJE.kvk,fontSize:7,color:'#333'}]},
  {width:60,text:''}]};};}
function header(logo){return function(){return {columns:[{width:'*',text:''},{image:logo,width:135,margin:[0,26,60,0]}]};};}
const tblLayout=(ruleRows)=>({hLineWidth:(i)=>ruleRows.includes(i)?0.75:0,vLineWidth:()=>0,
  paddingTop:()=>2,paddingBottom:()=>2,paddingLeft:()=>0,paddingRight:()=>6,hLineColor:()=>'#000'});
const RA=(t,b)=>({text:t,alignment:'right',bold:!!b});
const LA=(t,b)=>({text:t,bold:!!b});
const EU={text:'€',alignment:'left'};

function buildNotaDoc(d,logo){
  const body=[
    [LA('Omschrijving',true),{text:''},{text:''}],
    [LA('Parkeren vaste huur'),EU,RA(nl(d.vaste))],
    [LA('Voorschot parkeren variabele huur'),EU,RA(nl(d.voorschotVar))],
    [LA('Promotiebijdrage'),EU,RA(nl(d.promotie))],
    [LA('Voorschot servicekosten'),EU,RA(nl(d.service))],
    [LA('Subtotaal',true),{text:'€',bold:true},RA(nl(d.subtotaal),true)],
    [LA('BTW (21%)'),EU,RA(nl(d.btw))],
    [LA('Totaal',true),{text:'€',bold:true},RA(nl(d.totaal),true)]];
  return {pageSize:'A4',pageMargins:[56,80,56,150],header:header(logo),footer:footer(),
    defaultStyle:{fontSize:10,lineHeight:1.1,color:'#111'},content:[
    {text:d.tenant},{text:'Stationsplein 12-E'},{text:'6221 BT Maastricht',margin:[0,0,0,10]},
    {text:'Amsterdam, '+d.issueDate,margin:[0,0,0,10]},
    {text:'FACTUUR',bold:true,alignment:'center',margin:[0,0,0,9]},
    {text:'Betreft: Huurfactuur voor '+d.object},{text:'Periode: '+d.period},
    {text:'Vervaldatum: '+d.due},{text:'Factuurnummer: '+d.invno,margin:[0,0,0,9]},
    {text:'Geachte mevrouw, heer,',margin:[0,0,0,7]},
    {text:`Namens ${SJE.naam}, ${SJE.adres}, belasten wij u voor:`,margin:[0,0,0,7]},
    {table:{widths:['*','auto',70],body},layout:tblLayout([5,7,8]),margin:[0,0,0,10]},
    {text:`Vragen of opmerkingen over deze factuur kunt u richten aan ${SJE.contact}.`,margin:[0,0,0,7]},
    {text:'Wij verzoeken u het bovenstaande bedrag voor de vervaldatum over te maken naar het onderstaande rekeningnummer onder vermelding van het factuurnummer.',margin:[0,0,0,7]},
    {text:[{text:'Rekeningnummer IBAN: ',bold:true},SJE.iban]},
    {text:[{text:'Begunstigde: ',bold:true},SJE.naam]},
    {text:[{text:'BIC: ',bold:true},SJE.bic]},
    {text:[{text:'KVK-nummer: ',bold:true},SJE.kvk]},
    {text:[{text:'BTW-nummer: ',bold:true},SJE.btw]}]};
}

function buildBriefDoc(d,logo){
  const rowL=(oms,o,n,bold)=>[LA(oms,bold),EU,RA(nl(o),bold),EU,RA(nl(n-o),bold),EU,RA(nl(n),bold)];
  const body=[
    [LA('Omschrijving',true),{text:''},LA('Huidig bedrag',true),{text:''},LA('Wijziging',true),{text:''},LA('Nieuw bedrag',true)],
    rowL('Parkeren vaste huur',d.o.vaste,d.n.vaste),
    rowL('Voorschot parkeren variabele huur',d.o.voorschotVar,d.n.voorschotVar),
    rowL('Promotiebijdrage',d.o.promotie,d.n.promotie),
    rowL('Voorschot servicekosten',d.o.service,d.n.service),
    rowL('Subtotaal',d.o.subtotaal,d.n.subtotaal,true),
    [LA('B.t.w. (21%)'),EU,RA(nl(d.o.btw)),EU,RA(nl(d.n.btw-d.o.btw)),EU,RA(nl(d.n.btw))],
    rowL('Totaal',d.o.totaal,d.n.totaal,true)];
  return {pageSize:'A4',pageMargins:[56,80,56,150],header:header(logo),footer:footer(),
    defaultStyle:{fontSize:10,lineHeight:1.1,color:'#111'},content:[
    {text:d.tenant},{text:'Stationsplein 12-E'},{text:'6221 BT Maastricht',margin:[0,0,0,10]},
    {text:'Amsterdam, '+d.issueDate,margin:[0,0,0,10]},
    {text:'Indexering',bold:true,alignment:'center',margin:[0,0,0,9]},
    {text:'Betreft: Huurprijsindexering voor '+d.object},
    {text:'Ingangsdatum: '+d.ingang,margin:[0,0,0,9]},
    {text:'Geachte mevrouw, heer,',margin:[0,0,0,7]},
    {text:`Onder verwijzing naar de met u gesloten huurovereenkomst vindt wijziging plaats van de huurprijs en de drempelwaarden voor de variabele huur op basis van de wijziging van het prijsindexcijfer (september), uitgaande van de nieuwe index ${d.indexBase}.`,margin:[0,0,0,7]},
    {text:`Namens ${SJE.naam} informeren wij u over de indexatie per ${d.ingang0}.`,margin:[0,0,0,7]},
    {text:'Uw huurprijs voor 3 maanden wordt als volgt aangepast:',margin:[0,0,0,7]},
    {columns:[{width:70,text:'Berekening',bold:true},{width:'*',stack:[
      {text:[{text:`Maandindex ${d.idxYearNew} = ${nl2(d.idxNew)}`,decoration:'underline'}]},
      {text:`Maandindex ${d.idxYearOld} = ${nl2(d.idxOld)}   x € ${nl(d.o.vaste)} = € ${nl(d.n.vaste)}`}]}],margin:[0,0,0,7]},
    {table:{widths:['*','auto',58,'auto',52,'auto',58],body},layout:tblLayout([5,7,8]),fontSize:9,margin:[0,0,0,10]},
    {text:`Vanaf de voorgestelde indexeringsdatum ${d.ingang0} is het bovenstaande bedrag per kwartaal verschuldigd. Wij verzoeken u vriendelijk om hiermee rekening te houden bij de huurbetaling.`,margin:[0,0,0,7]},
    {text:'De omzetdrempels voor de variabele huur worden op dezelfde datum en op dezelfde wijze als volgt aangepast naar:',margin:[0,0,0,4]},
    {ul:[`Drempelwaarde 1 (50% omzetdeling): € ${nl(d.drempel1)}`,`Drempelwaarde 2 (70% omzetdeling): € ${nl(d.drempel2)}`],margin:[0,0,0,10]},
    {text:'Hoogachtend,',margin:[0,0,0,10]},{text:'Orange Investment Managers'}]};
}

function amountsFromRow(r){const round2=x=>Math.round(x*100)/100;
  const o={vaste:+r.fixed_rent_quarter,voorschotVar:+r.advance_turnover_rent,promotie:+r.promotion_contribution,service:+r.service_charge_advance};
  o.subtotaal=round2(o.vaste+o.voorschotVar+o.promotie+o.service);o.btw=round2(o.subtotaal*0.21);o.totaal=round2(o.subtotaal+o.btw);return o;}

const api={buildNotaDoc,buildBriefDoc,amountsFromRow,nl,nl2,datum,MND,SJE};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')window.rentdocs=api;
})();
