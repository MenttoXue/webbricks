var WB_SITES=[
 {id:"restaurant",name:"Marlow Kitchen",label:"Restaurant",desc:"Wine and gold, classic serif type and a menu you read like a printed card.",
  h:"Dinner by the fire, Tuesday to Sunday.",p:"Seasonal menu and local wine. Book a table online.",cta:["Reserve a table","See the menu"],
  about:{title:"Our story",text:["Marlow Kitchen opened in 2016 in a converted brick bakery. We cook over a wood fire and change the menu with the seasons.","Most of our vegetables, eggs and dairy come from farms within 60 miles. We pour wines from small producers and keep a short list of local beers."]},
  lists:[
   {title:"Menu",items:[["Wood-fired flatbread","$14","Whipped ricotta, honey, thyme"],["Roasted carrots","$11","Harissa yogurt, pistachio"],["Braised short rib","$28","Polenta, red wine sauce"],["Seared trout","$26","Fennel, lemon, brown butter"],["Mushroom risotto","$22","Parmesan, chives"],["Olive oil cake","$9","Orange, whipped cream"]]},
   {title:"Drinks",items:[["House red, glass","$12"],["House white, glass","$12"],["Seasonal cocktail","$14"],["Local draft beer","$7"]]},
   {title:"Private events",items:[["Dining room","Up to 40 guests"],["Patio","Up to 25 guests"],["Catering","Orders of 10 or more"]]}],
  quotesTitle:"What guests say",quotes:[["The flatbread alone is worth the trip.","Dana R."],["We held our anniversary dinner here and the staff remembered every detail.","Chris and Lee"],["Great wine list and a patio that stays warm in October.","Priya S."]],
  faq:[["Do you take walk-ins?","Yes. We hold the bar and patio for walk-ins. Reservations are recommended on weekends."],["Do you have vegetarian options?","Yes. About half the menu is vegetarian, and we can adjust most dishes for allergies."],["Can I book a private event?","Yes. Send us the date and guest count and we will reply with a menu and a price."]],
  infoTitle:"Visit us",info:[["Hours","Tuesday to Sunday, 5 to 10 pm"],["Address","12 Main Street"],["Reservations","(555) 010-4411"],["Parking","Street parking and a lot behind the building"]]},
 {id:"heating-ac",name:"Cool Breeze Heating & Air",label:"Heating & AC",desc:"Ice blue and orange, a huge uppercase headline, sharp corners and a call button you cannot miss.",
  h:"No heat? We can be there today.",p:"Licensed repair and installation for furnaces, heat pumps and air conditioners.",cta:["Call (555) 010-2030","Book a repair"],
  about:{title:"Who we are",text:["Cool Breeze has repaired heating and cooling systems in the county for 18 years. Our technicians are licensed, background-checked and arrive in marked trucks.","We quote the price before we start work, and we explain what failed in plain language."]},
  lists:[
   {title:"Services",items:[["Furnace repair","Same day","Gas and electric furnaces"],["AC installation","Free quote","Central air and ductless"],["Heat pump service","Book online","Install, repair and replace"],["Seasonal tune-up","$89","Heating or cooling check"],["Emergency line","24/7","Call any time"]]},
   {title:"Pricing",items:[["Repair visit","$79","Applied to the repair if you go ahead"],["Tune-up","$89","Includes a filter check"],["New system estimate","Free","In-home, no obligation"],["Financing","Monthly plans","For installations"]]}],
  quotesTitle:"Customer reviews",quotes:[["Furnace died on a Sunday night and they were here by 8 am.","Marcus T."],["Clear price up front and no surprises on the bill.","Elena V."],["They installed our heat pump in one day and cleaned up.","Tom and Aisha B."]],
  faq:[["How fast can you come?","For no-heat and no-cooling calls we aim to arrive the same day."],["Do you charge for estimates?","No. Estimates for new systems are free."],["Which brands do you service?","We service all major brands of furnaces, heat pumps and air conditioners."]],
  infoTitle:"Contact",info:[["Phone","(555) 010-2030"],["Hours","Every day, all day"],["Service area","The whole county"],["License","State license number on every truck"]]},
 {id:"school",name:"Maple Ridge Academy",label:"School",desc:"Sunny yellow and blue, rounded shapes, large dates and friendly type that families can scan quickly.",
  h:"Enrollment is open for next fall.",p:"Kindergarten through grade 8. Come see the classrooms.",cta:["Book a tour","Apply now"],
  about:{title:"About the school",text:["Maple Ridge Academy is a small independent school for kindergarten through grade 8, with about 220 students and 12 students for every teacher.","Classes cover reading, math, science, languages, art and music, and every student joins a weekly service project."]},
  lists:[
   {title:"Upcoming dates",items:[["Open house","Jan 18"],["Application deadline","Mar 1"],["Spring concert","Apr 12"],["First day of school","Sep 3"]]},
   {title:"Programs",items:[["Lower school","Grades K to 3","Reading, math and hands-on science"],["Middle school","Grades 4 to 8","Advisory groups and electives"],["Before and after care","7:30 am to 6 pm","Homework help and play"],["Summer camp","June to August","Art, sports and science weeks"]]},
   {title:"How to apply",items:[["Book a tour","30 minutes"],["Send the application","By Mar 1"],["Student visit","A day in class"],["Decision","By Mar 20"]]}],
  quotesTitle:"From our families",quotes:[["My daughter walks in every morning knowing her teacher by name.","Parent, grade 2"],["The middle school advisory group changed how my son feels about school.","Parent, grade 7"],["The tour answered every question we had.","New parent"]],
  faq:[["What does it cost?","Tuition depends on the grade. We share the current schedule at each tour, and financial aid is available."],["Is there a uniform?","No uniform, but there is a simple dress code."],["Do you offer transportation?","We run bus routes to nearby towns. Ask the office for the current map."]],
  infoTitle:"Visit the school",info:[["Grades","Kindergarten through 8"],["Office hours","Monday to Friday, 8 am to 4 pm"],["Address","40 Maple Road"],["Phone","(555) 010-7788"]]}];

angular.module("wb",[])
.controller("Main",["$scope","$window",function($s,$w){
$s.services=[
 {name:"Restaurants",text:"Menus that load fast on a phone, online reservations, catering and event requests, hours and directions up front."},
 {name:"Heating & AC",text:"Tap-to-call buttons, repair and quote requests, service area pages, financing details and customer reviews."},
 {name:"Schools",text:"Admissions and tour booking, calendars, staff pages, news, forms and clear information for families."},
 {name:"Something else?",text:"Salons, gyms, contractors, clinics, nonprofits. If you need a website, tell us what you do and we will build it."}];
$s.features=["A custom design for each client","Works on phones and computers","Found on Google: search-friendly setup and a Google Business profile","Contact forms, booking and call buttons that work","Hosting, security and a domain name","Edits and updates when your hours, menu or prices change"];
$s.steps=[["Talk","We ask about your business and what you want the site to do."],["Design","You review a design for your home page and tell us what to change."],["Build","We write the pages, add your photos and set up forms and booking."],["Launch","We publish the site and test it on phones and computers."]];
$s.types=["Restaurant","Heating & AC","School","Other"];
$s.f={type:"Restaurant"};$s.msg="";
$s.send=function(form){
 if(form.$invalid){form.name.$setTouched();form.email.$setTouched();$s.msg="Enter your name and a valid email address.";return}
 var f=$s.f,body="Name: "+f.name+"\nEmail: "+f.email+"\nBusiness type: "+f.type+"\n\n"+(f.note||"");
 $w.location.href="mailto:hello@webbricks.example?subject="+encodeURIComponent("Website request from "+f.name)+"&body="+encodeURIComponent(body);
 $s.msg="Opening your email app to send the request."};
}])
.controller("Gallery",["$scope",function($s){$s.sites=WB_SITES}])
.controller("Model",["$scope",function($s){var id=document.body.getAttribute("data-site");$s.site=WB_SITES.filter(function(x){return x.id===id})[0]||null}]);
