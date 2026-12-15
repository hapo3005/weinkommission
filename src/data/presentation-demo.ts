// Presentation fixtures ONLY. Never treat as verified business facts.
export const presentationDemo = {
 enabled: true,
 metrics: [
  {value:'1,2 Mio.',unit:'l',label:'Vermitteltes Jahresvolumen'},
  {value:'200+',unit:'',label:'Kontakte im Erzeugernetzwerk'},
  {value:'37',unit:'Jahre',label:'Erfahrung im Weinmarkt'},
  {value:'98',unit:'%',label:'Abgestimmte Vermittlungsfälle'}
 ],
 history:[
  {year:'1989',title:'Die erste Verbindung',description:'Aufbau einer persönlichen Weinvermittlung an der Mosel.'},
  {year:'2000',title:'Ein wachsendes Netzwerk',description:'Erweiterung der Zusammenarbeit mit Erzeugern und professionellen Abnehmern.'},
  {year:'2015',title:'Neue Marktanforderungen',description:'Stärkere Ausrichtung auf Mengenplanung, Qualität und Lieferkoordination.'},
  {year:'2026',title:'Die nächste Generation',description:'Beispiel für die Verbindung gewachsener Beziehungen mit digitalen Werkzeugen.'}
 ],
 team:[
  {initials:'GL',role:'Geschäftsleitung',focus:'Marktkenntnis & persönliche Vermittlung',description:'Strategische Betreuung von Erzeugern, Abnehmern und geschäftlichen Vereinbarungen.'},
  {initials:'PV',role:'Partnerbetreuung',focus:'Angebote & Bedarfe',description:'Abstimmung von Partien, Anforderungen, Proben und Rückmeldungen.'},
  {initials:'KO',role:'Koordination',focus:'Ablauf & Dokumentation',description:'Koordination von Lieferfenstern, Vorgängen und Unterlagen.'}
 ],
 cases:[
  {id:'D-01',label:'Erzeuger / Mittelmosel',title:'Aus einer Partie wird ein passender Absatzweg.',volume:42000,grape:'Riesling',duration:'12 Tage',challenge:'Eine größere Partie soll in einem definierten Zeitfenster vermarktet werden.',solution:'Anforderungen abgleichen, Muster koordinieren und einen passenden Bedarf gegenüberstellen.',result:'42.000 Liter im beispielhaften Vermittlungsprozess vollständig zugeordnet.'},
  {id:'D-02',label:'Kellerei / Deutschland',title:'Mehrere Partien. Ein abgestimmter Bedarf.',volume:120000,grape:'Weißwein',duration:'3 Partien',challenge:'Ein Beschaffungsbedarf lässt sich nicht durch eine einzelne Partie decken.',solution:'Drei kompatible Modellangebote zusammenführen und Lieferfenster abstimmen.',result:'120.000 Liter rechnerisch abgedeckt.'},
  {id:'D-03',label:'Handel / Export',title:'Ein klar definiertes Qualitätsprofil.',volume:25000,grape:'Riesling',duration:'2 Muster',challenge:'Ein Abnehmer sucht eine Partie mit festgelegten Qualitätsanforderungen.',solution:'Analytik und sensorische Vorgaben in einem Beschaffungsprofil zusammenfassen.',result:'25.000 Liter im Modellfall zur weiteren Prüfung ausgewählt.'}
 ],
 offers:[
  {id:'WP-D001',grape:'Riesling',year:2026,origin:'Bernkastel',liters:42000,price:0.80,status:'Verfügbar'},
  {id:'WP-D002',grape:'Müller-Thurgau',year:2026,origin:'Obermosel',liters:30000,price:0.62,status:'Bemusterung'},
  {id:'WP-D003',grape:'Riesling',year:2025,origin:'Saar',liters:18000,price:0.94,status:'Verfügbar'},
  {id:'WP-D004',grape:'Weißwein',year:2026,origin:'Burg Cochem',liters:55000,price:0.68,status:'Verfügbar'}
 ],
 needs:[
  {id:'BD-D001',grape:'Riesling',liters:60000,window:'Januar 2027',status:'Offen'},
  {id:'BD-D002',grape:'Weißwein',liters:50000,window:'Februar 2027',status:'Bemusterung'}
 ],
 market:[
  {month:'Sep 2026',price:0.71},{month:'Okt 2026',price:0.74},{month:'Nov 2026',price:0.78},{month:'Dez 2026',price:0.80}
 ]
};
