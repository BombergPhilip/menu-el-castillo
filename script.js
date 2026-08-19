const menuData = [
  {
    "title": "Nachos",
    "description": "glem udtale bare peg på nummeret :).",
    "items": [
      { "name": "1. NACHOS ORDINARE", "description": "Dybstegte tortillachips med bønner, salsa, chedder ost og créme fraiche", "price": "51,00 kr."},
      { "name": "2. GUACAMOLE", "description": "Hjemmelavet guacamole med sprøde tortillachips", "price": "55,00 kr."},
      { "name": "3. NACHOS CON POLLO", "description": "Sprøde tortillachips grantineret med chedder ost, salsa kylling og créme fraiche", "price": "65,00 kr."},
      { "name": "4. Quesadilla de Champiñones", "description": "Ostefyldt tortilla med svampe og pico de gallo.", "price": "95,00" },
      { "name": "5. Nachos El Castillo", "description": "Sprøde tortillachips med smeltet cheddarost, salsa, oksekød, jalapeños, bønner, crème fraiche og guacamole", "price": "68,00 kr." },
      { "name": "6. Nachos vegetar", "description": "Sprøde tortillachips gratineret med cheddarost, salsa, guacamole, crème fraiche og sauterede grøntsager", "price": "65,00 kr." },
      { "name": "7. Nachos Totopos", "description": "Sprøde tortillachips med parmesanost, jalapeños og guacamole", "price": "55,00 kr." },
      { "name": "16. Nachos con guacamole", "description": "Nachos med guacamole gratineret med cheddarost", "price": "62,00 kr." }
    ]
  },
  {
    "title": "Forretter",
    "description": "Lette og smagfulde startere med mexikansk karakter.",
    "items": [
      { "name": "8. El Castillo’s Mices", "description": "Dybsteget poblano-chili fyldt med ost", "price": "79,00." },
      { "name": "9. Tostadas de Gamberati", "description": "Dybsteget majstortilla med rejer, salat, guacamole, salsa, crème fraiche og dressing", "price": "55,00 kr." },
      { "name": "11. Tomat og avocado salat", "description": "Sprøde nachos med avocado og tomat samt olivenolie og citron", "price": "48,00 kr." },
      { "name": "12. Alitas de pollo", "description": "Kyllingevinger i stærk barbecuesauce", "price": "51,00 kr." },
      { "name": "13. Quesadillas Sonorenses", "description": "Ovnbagt hvedemelstortilla fyldt med cheddarost, jalapeños og guacamole", "price": "51,00 kr." },
      { "name": "14. Sopa del dia", "description": "Dagens suppe", "price": "45,00 kr." },
      { "name": "15. Tortilla og hvidløgsbrød", "description": "Ovnbagt hvedemelstortilla fyldt med ost og jalapeños samt hvidløgsbrød.", "price": "49,00 kr." },
      { "name": "17. Kyllingevinger og tortilla", "description": "To kyllingevinger og to tortillas med ost og jalapeños samt nachos med guacamole", "price": "85,00 kr." },
      { "name": "18. Hvidløgsbrød med hakket tomat", "description": "Ingen yderligere beskrivelse", "price": "25,00 kr." }
    ]
  },
  {
    "title": "Burrito",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "19. Burrito de pollo", "description": "Stor hvedemelstortilla fyldt med kylling og smeltet ost. Serveres med crème fraiche, guacamole, ris og salat", "price": "99,00 kr." },
      { "name": "20. Burrito Mexicano", "description": "Burrito Mexicano, Stor hvedemelstortilla fyldt med stærk chili con carne og smeltet ost. Serveres med crème fraiche, guacamole, ris og salat", "price": "99,00 kr." },
      { "name": "21. Burrito seafood", "description": "Stor hvedemelstortilla fyldt med alt godt fra havet og ost. Serveres med crème fraiche, guacamole, ris og salat", "price": "112,00 kr." },
      { "name": "22. Burrito vegetar", "description": "Stor hvedemelstortilla med friske grøntsager og smeltet ost. Serveres med crème fraiche, guacamole, ris og salat", "price": "95,00 kr." }
    ]
  },
  {
    "title": "Enchiladas",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "23. Enchiladas carne", "description": "To små bløde hvedemelstortillas fyldt med hakket oksekød og oksekødsstrimler, gratineret med ost. Serveres med crème fraiche, salsa, ris og salat", "price": "105,00 kr." },
      { "name": "24. Enchiladas pollo con carne", "description": "To små hvedemelstortillas fyldt med hakket oksekød og kyllingestrimler, gratineret med ost. Serveres med crème fraiche, salsa, ris og salat", "price": "105,00 kr." },
      { "name": "25. Enchiladas Suizas", "description": "To små hvedemelstortillas fyldt med kyllingestrimler, gratineret med ost. Serveres med crème fraiche, salsa, ris og salat", "price": "105,00 kr." }
    ]
  },
  {
    "title": "Tostadas",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "26. Tostada con carne", "description": "Sprød tortilla formet som en kurv, dækket med oksekødsstrimler og ost. Serveres med ris, salat, guacamole, salsa og bønner", "price": "94,00 kr." },
      { "name": "27. Tostada de pollo", "description": "Sprød tortilla formet som en kurv, dækket med kyllingestrimler og ost. Serveres med ris, salat, guacamole, salsa og bønner", "price": "94,00 kr." }
    ]
  },
  {
    "title": "Chimichangas",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "28. Chimichanga de carne", "description": "Oksekødsstrimler med krydret flødesauce og ost, indbagt i en stor tortilla med guacamole og crème fraiche. Serveres med ris og bønner", "price": "112,00 kr." },
      { "name": "29. Chimichanga de pollo", "description": "Kyllingestrimler med krydret flødesauce og ost, indbagt i en stor tortilla med guacamole og crème fraiche. Serveres med ris og bønner", "price": "112,00 kr." }
    ]
  },
  {
    "title": "Tacos",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "30. Plato de tacos", "description": "To sprøde majstacos fyldt med kyllingestrimler og oksekødsstrimler, garneret med guacamole, crème fraiche, fetaost, salat og tomat", "price": "90,00 kr." },
      { "name": "31. Comida corrida combinación", "description": "To små bløde hvedemelstortillas fyldt med hakket oksekød, kyllingestrimler og smeltet ost samt én taco med oksekødsstrimler. Serveres med ris, salat, fetaost, guacamole og crème fraiche", "price": "125,00 kr." },
      { "name": "32. Chili con carne de la casa", "description": "ød tortillakurv fyldt med chili con carne. Serveres med ris, salat, guacamole og crème fraiche", "price": "94,00 kr." }
    ]
  },
  {
    "title": "Fajitas",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "33. Beef fajitas", "description": "Tyndtskåret oksefilet krydret med krydderier. Serveres med tre små bløde hvedemelstortillas, salat, ris, bønner, guacamole, crème fraiche, salsa, cheddarost, majs, jalapeños og ananas", "price": "125,00 kr." },
      { "name": "34. Pollo fajitas", "description": "Tyndtskåret kylling krydret med krydderier. Serveres med tre små bløde hvedemelstortillas, salat, ris, bønner, guacamole, crème fraiche, salsa, cheddarost, majs, jalapeños og ananas", "price": "125,00 kr." },
      { "name": "35. Vegetar fajitas", "description": "Sauterede friske krydrede grøntsager. Serveres med tre små bløde hvedemelstortillas, salat, ris, bønner, guacamole, crème fraiche, salsa, cheddarost, majs, jalapeños og ananas", "price": "105,00 kr." }
    ]
  },
  {
    "title": "Kødretter",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "40. Steak El Castillo’s", "description": "Steak af oksefilet krydret med lidt chili. Serveres med mexicansk sauce, stegte kartoffelbåde, frijoles og salat", "price": "129,00 kr." },
      { "name": "41. Carne Picador", "description": "Stykker af oksefilet på spyd. Serveres med kartoffelbåde, frijoles, salat og krydret sauce", "price": "129,00 kr." }
    ]
  },
  {
    "title": "Pasta",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "42. Navnet er overstreget", "description": "pastaret med oksefilet, Spaghetti med oksefiletstykker, champignon, grøn peber og flødesauce", "price": "99,00 kr." },
      { "name": "43. Spaghetti Bolognese", "description": "Spaghetti med kødsauce", "price": "89,00 kr." }
    ]
  },
  {
    "title": "Fisk",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "44. Navnet er overstreget", "description": "fiskeret med hellefisk, Pandstegt hellefisk med kæmpemuslinger og blæksprutteringe, serveret med flødesauce og ris", "price": "125,00 kr." },
      { "name": "45. Navnet er overstreget", "description": "pandstegt hellefisk, Pandstegt hellefisk i flødesauce med ris og to varme bløde hvedemelstortillas", "price": "109,00 kr." },
      { "name": "46. Calamares fritos", "description": "Indbagte blæksprutteringe med hvidløgsdressing. Serveres med ris og salat", "price": "86,00 kr." }
    ]
  },
  {
    "title": "Børneretter",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "66. Kyllete med pommes og gulerødder", "description": "Kylling med pommes frites og gulerødder", "price": "49,00 kr." },
      { "name": "69. Navnet er overstreget", "description": "pizza med skinke og ost, Pizza med skinke og ost", "price": "49,00 kr." },
      { "name": "70. Tacos for kids", "description": "Én taco med hakket oksekød, som også kan laves med blød tortilla. Serveres med salat og ris", "price": "49,00 kr." },
      { "name": "71. Spaghetti med kødsauce", "description": "Spaghetti med hakket kødsauce", "price": "49,00 kr." },
      { "name": "72. To kugler is med flødeskum og chokoladesauce", "description": "Blandet is med flødeskum og chokoladesauce", "price": "30,00 kr." }
    ]
  },
  {
    "title": "Tilbehør",
    "description": "Klassiske og rustikke retter, tilberedt med kærlighed.",
    "items": [
      { "name": "73. Pommes frites", "description": "Ingen yderligere beskrivelse angivet", "price": "25,00 kr." },
      { "name": "74. Tre små hvedemelstortillas", "description": "Tre små tortillas", "price": "18,00 kr." },
      { "name": "75. Ekstra tilbehør", "description": "Ekstra tilbehør til retten.", "price": "15,00 kr." },
      { "name": "76. Guacamole-dip", "description": "Ingen yderligere beskrivelse angivet", "price": "18,00 kr." },
      { "name": "77. Jalapeños eller hot chilisauce", "description": "Ingen yderligere beskrivelse angivet", "price": "15,00 kr." },
      { "name": "78. Brød og smør", "description": "Brød med smør", "price": "15,00 kr." },
      { "name": "81. En skål blandet salat", "description": "Blandet salat", "price": "25,00 kr." }
    ]
  },
  {
    "title": "Desserter",
    "description": "Søde afslutninger med mexikansk inspiration.",
    "items": [
      { "name": "90. Blandet is med flødeskum og chokoladesauce", "description": "Blandet is med flødeskum og chokoladesauce", "price": "42,00 kr." },
      { "name": "91. Banana split", "description": "Ingen yderligere beskrivelse angivet", "price": "45,00 kr." },
      { "name": "92. Pandekage med is og chokoladesauce", "description": "Pandekage med is", "price": "45,00 kr." },
      { "name": "93. Copa El Castillo’s med tequila", "description": "Blandet is med tequila.", "price": "49,00 kr." }
    ]
  },
  {
    "title": "Faste menuer og buffet",
    "description": "Søde afslutninger med mexikansk inspiration.",
    "items": [
      { "name": "98. Menu 1", "description": "Forret: Alitas de pollo – kyllingevinger i stærk barbecuesauce med gulerodsstænger og hvidløgsdressing. Hovedret: Tostada con carne – tortillakurv med oksekød og ost, serveret med salsa, ris, salat, guacamole, crème fraiche og bønner. Dessert: Helado mixto – blandet is med flødeskum og chokoladesauce", "price": "155,00 kr." },
      { "name": "99. Menu 2", "description": "Forret: Guacamole – sprøde nachos med guacamole. Hovedret: Chimichanga pollo – stor tortilla med kylling i flødesauce, guacamole, crème fraiche og ris. Dessert: Hojuela con helado – pandekage med is", "price": "175,00 kr." },
      { "name": "Taco-buffet", "description": "Taco-buffet fra kl. 17.00 til 21.00", "price": "108,00 kr." },
      { "name": "Børnebuffet", "description": "Taco-buffet for børn fra 2 til 10 år, kl. 17.00 til 21.00", "price": "54,00 kr." }
    ]
  },
  {
    "title": "Drikkevarer",
    "description": "Fra klassiske cocktails til kolde refrescos.",
    "items": [
      { "name": "Horchata", "description": "Kold risdrik med kanel og vanilje.", "price": "49 kr." },
      { "name": "Margarita", "description": "Citrus cocktail med tequila og lime.", "price": "99 kr." },
      { "name": "Michelada", "description": "Øl med lime, chili og saltkant.", "price": "89 kr." },
      { "name": "Agua Fresca", "description": "Frisk frugt- og urtedrik med lime eller mango.", "price": "45 kr." },
      { "name": "Mexican Coffee", "description": "Kaffe med kanel, chokolade og crema.", "price": "59 kr." }
    ]
  }
];

function el(tag, className, html) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

function renderMenu(data){
  const root = document.getElementById('menu');
  root.innerHTML = '';
  data.forEach((section, idx) => {
    const sec = el('section','section');
    sec.id = `section-${idx}`;
    const header = el('div','section-header');
    const titleWrap = el('div');
    titleWrap.appendChild(el('h2','section-title',section.title));
    titleWrap.appendChild(el('div','section-desc',section.description || ''));
    header.appendChild(titleWrap);
    sec.appendChild(header);

    const itemsWrap = el('div','items');
    (section.items||[]).forEach(it=>{
      const item = el('article','item');
      const ih = el('div','item-header');
      ih.appendChild(el('div','item-name',it.name));
      ih.appendChild(el('div','price',it.price));
      item.appendChild(ih);
      if(it.description) item.appendChild(el('div','item-desc',it.description));
      itemsWrap.appendChild(item);
    });

    sec.appendChild(itemsWrap);
    root.appendChild(sec);
  });
}

function buildSidebar(data){
  const sidebar = document.getElementById('sidebar');
  if(!sidebar) return;
  const toggle = document.getElementById('sidebar-toggle');
  sidebar.innerHTML = '';
  data.forEach((section, idx) => {
    const a = el('a','sidebar-link', section.title);
    a.href = `#section-${idx}`;
    a.addEventListener('click', e=>{
      e.preventDefault();
      const target = document.getElementById(`section-${idx}`);
      if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      if(window.innerWidth < 600 && toggle){
        sidebar.classList.remove('is-open');
        sidebar.classList.add('is-closed');
        toggle.setAttribute('aria-expanded','false');
        toggle.setAttribute('aria-label','Åbn menuoversigt');
        toggle.title = 'Åbn menuoversigt';
      }
    });
    sidebar.appendChild(a);
  });

  // highlight active link on scroll
  const links = Array.from(sidebar.querySelectorAll('.sidebar-link'));
  function onScroll(){
    let activeIndex = 0;
    data.forEach((_, i)=>{
      const s = document.getElementById(`section-${i}`);
      if(!s) return;
      const rect = s.getBoundingClientRect();
      if(rect.top <= 120) activeIndex = i;
    });
    links.forEach((lnk, i)=> lnk.classList.toggle('active', i === activeIndex));
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

    if(toggle){
    const initiallyOpen = window.innerWidth >= 600;
    sidebar.classList.toggle('is-open', initiallyOpen);
    sidebar.classList.toggle('is-closed', !initiallyOpen);
    toggle.setAttribute('aria-expanded', String(initiallyOpen));
    toggle.setAttribute('aria-label', initiallyOpen ? 'Luk menuoversigt' : 'Åbn menuoversigt');
    toggle.title = initiallyOpen ? 'Luk menuoversigt' : 'Åbn menuoversigt';
      toggle.addEventListener('click',()=>{
        const isOpen = sidebar.classList.toggle('is-open');
        sidebar.classList.toggle('is-closed', !isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Luk menuoversigt' : 'Åbn menuoversigt');
        toggle.title = isOpen ? 'Luk menuoversigt' : 'Åbn menuoversigt';
      });
    }
}

document.addEventListener('DOMContentLoaded',()=>{
  renderMenu(menuData);
  buildSidebar(menuData);
});
