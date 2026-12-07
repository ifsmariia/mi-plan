/* Mi plan · datos de la vista previa
   Calorías y macros aproximados por medida casera (Tabla ICBF / USDA / etiquetas). Todo es editable en la app real. */
window.DATA = (() => {

/* ---------- Tabla de ingredientes ----------
   clave: [nombre, categoría, medida casera, gramos, kcal, proteína, carbohidratos, grasa, ilustración] */
const I = {
 huevo:['Huevo','pro','1 unidad',50,72,6.3,.4,4.8,'egg'],
 clara:['Clara de huevo','pro','1 clara',33,17,3.6,.2,0,'egg'],
 codorniz:['Huevos de codorniz','pro','3 unidades',27,43,3.5,.1,3,'egg'],
 pechuga:['Pechuga de pollo','pro','1 palma',120,198,37,0,4.3,'poultry_leg'],
 pernil:['Pernil de pollo','pro','1 presa',120,230,30,0,12,'meat_on_bone'],
 carne:['Carne molida magra','pro','1 porción',100,180,21,0,10,'cut_of_meat'],
 cerdo:['Cerdo magro','pro','1 porción',100,160,27,0,5,'bacon'],
 higado:['Hígado de res','pro','1 porción',100,135,20,4,4,'cut_of_meat'],
 pescado:['Filete de tilapia','pro','1 filete',120,154,31,0,3,'fish'],
 atun:['Atún en agua','pro','1 lata escurrida',120,130,29,0,1,'canned_food'],
 sardina:['Sardinas en lata','pro','1 lata',125,210,25,0,11,'canned_food'],
 soya:['Soya texturizada','pro','½ taza seca',25,85,13,7,.3,'chestnut'],
 lenteja:['Lentejas cocidas','pro','1 taza',200,230,18,40,.8,'beans'],
 frijol:['Fríjoles cocidos','pro','1 taza',170,225,15,40,1,'beans'],
 garbanzo:['Garbanzos cocidos','pro','1 taza',165,270,15,45,4,'falafel'],
 jamon:['Jamón de pavo','pro','1 tajada',20,25,4,.5,.6,'bacon'],
 kani:['Palitos de cangrejo','pro','4 barritas',70,80,6,12,.5,'fried_shrimp'],
 proteina:['Proteína en polvo','pro','1 scoop',30,120,24,3,1.5,'jar'],
 camaron:['Camarón','pro','1 porción',100,99,24,0,.3,'shrimp'],
 natriprot:['Bebida láctea de proteína Natri','d1','1 botella 250 ml',250,140,15,12,3,'beverage_box'],
 leche:['Leche descremada','lac','1 vaso',240,83,8,12,.2,'glass_of_milk'],
 lechepolvo:['Leche en polvo descremada','lac','2 cucharadas',20,72,7,10,.2,'glass_of_milk'],
 yogur:['Yogur griego natural','lac','1 taza',200,120,20,8,.5,'bowl_with_spoon'],
 kumis:['Kumis sin azúcar','lac','1 vaso',200,110,6,10,5,'baby_bottle'],
 queso:['Queso campesino','lac','1 tajada',30,75,5.5,1,5.5,'cheese_wedge'],
 mozza:['Queso mozzarella light','lac','1 tajada o barra',30,70,7,1,4,'cheese_wedge'],
 qcrema:['Queso crema light','lac','1 cucharada',15,35,1,1,3,'butter'],
 parme:['Queso parmesano','lac','1 cucharada',5,21,1.9,.2,1.4,'cheese_wedge'],
 almendra:['Bebida de almendras','lac','1 vaso',240,35,1,1,2.5,'beverage_box'],
 palitoq:['Palitos de queso Lara','ara','1 palito',20,62,6,.5,4,'cheese_wedge'],
 babybel:['Babybel Light','sup','1 quesito',20,42,5,0,2.4,'cheese_wedge'],
 arepa:['Arepa mediana','har','1 unidad',70,150,3,30,2.5,'flatbread'],
 arroz:['Arroz cocido','har','½ taza',80,104,2,23,.2,'cooked_rice'],
 papa:['Papa','har','1 mediana',150,116,3,26,.1,'potato'],
 criolla:['Papa criolla','har','5 unidades',100,90,2,20,.1,'potato'],
 avena:['Avena en hojuelas','har','4 cucharadas',30,117,4,20,2,'bowl_with_spoon'],
 pan:['Pan multigranos','har','1 tajada',30,75,3.5,13,1,'bread'],
 tortilla:['Tortilla integral','har','1 unidad',40,120,4,20,3,'taco'],
 pasta:['Pasta cocida','har','½ taza',70,110,4,22,.6,'spaghetti'],
 maduro:['Plátano maduro','har','½ unidad',100,120,1.3,32,.4,'roasted_sweet_potato'],
 yuca:['Yuca','har','1 trozo',100,160,1.4,38,.3,'roasted_sweet_potato'],
 maiz:['Maíz pira','har','3 tazas hechas',24,93,3,19,1,'popcorn'],
 granola:['Granola casera','har','1 cucharada colmada',10,45,1.2,6.5,1.5,'bowl_with_spoon'],
 garroz:['Galleta de arroz con quinua Bem','ara','1 unidad',9,30,.7,7,.3,'moon_cake'],
 tostadamaiz:['Tostada de maíz inflado Natri','d1','1 unidad',9,30,.7,7,.2,'moon_cake'],
 mazorca:['Mazorca','har','½ unidad',50,48,1.7,10.5,.7,'ear_of_corn'],
 saltin:['Saltín Noel integral','sup','8 galletas',24,102,2.5,17,2.6,'moon_cake'],
 oblea:['Oblea','sup','2 obleas',10,40,.8,8,.3,'moon_cake'],
 salmas:['Láminas de maíz Salmas','d1','3 láminas',18,70,1.5,14,.8,'moon_cake'],
 brocoli:['Brócoli','ver','1 taza',90,31,2.5,6,.3,'broccoli'],
 coliflor:['Coliflor','ver','1 taza',100,25,2,5,.3,'broccoli'],
 calabacin:['Calabacín','ver','1 unidad',200,34,2.4,6,.6,'cucumber'],
 berenjena:['Berenjena','ver','1 taza',80,20,.8,5,.1,'cucumber'],
 repollo:['Repollo','ver','1 taza',90,22,1.1,5,.1,'leafy_green'],
 espinaca:['Espinaca','ver','1 taza',30,7,.9,1,.1,'leafy_green'],
 zanahoria:['Zanahoria','ver','1 unidad',60,25,.6,6,.1,'carrot'],
 tomate:['Tomate','ver','1 unidad',120,22,1,5,.2,'tomato'],
 cebolla:['Cebolla','ver','½ unidad',50,20,.5,4.5,0,'onion'],
 ajo:['Ajo','ver','1 diente',3,4,.2,1,0,'garlic'],
 pimenton:['Pimentón','ver','½ unidad',60,15,.5,3.5,.1,'bell_pepper'],
 champi:['Champiñones','ver','1 taza',70,15,2.2,2.3,.2,'mushroom'],
 ahuyama:['Ahuyama','ver','1 taza',120,40,1,10,.1,'roasted_sweet_potato'],
 pepino:['Pepino cohombro','ver','1 unidad',200,30,1.3,7,.2,'cucumber'],
 lechuga:['Lechuga','ver','2 tazas',70,10,.9,2,.1,'green_salad'],
 cherry:['Tomates cherry','ver','1 taza',150,27,1.3,6,.3,'tomato'],
 palmito:['Palmitos','ver','½ lata',100,28,2.5,4.6,.6,'cucumber'],
 aguacate:['Aguacate','ver','¼ de unidad',50,80,1,4,7,'avocado'],
 edamame:['Edamames','ver','½ taza',75,95,9,7,4,'pea_pod'],
 cilantro:['Cilantro','ver','1 puñadito',5,1,0,0,0,'herb'],
 limon:['Limón','ver','1 unidad',60,10,.2,3,0,'lemon'],
 habichuela:['Habichuela','ver','1 taza',100,31,1.8,7,.2,'pea_pod'],
 arveja:['Arveja','ver','½ taza',80,60,4,10,.3,'pea_pod'],
 pepinillo:['Pepinillos','sup','5 pepinillos',50,8,.3,1.5,.1,'cucumber'],
 aceituna:['Aceitunas','sup','5 aceitunas',20,25,.2,.6,2.5,'olive'],
 banano:['Banano','fru','1 unidad',120,105,1.3,27,.4,'banana'],
 mango:['Mango maduro','fru','1 taza',165,99,1.4,25,.6,'mango'],
 fresa:['Fresas','fru','1 taza',150,48,1,11,.5,'strawberry'],
 mora:['Moras','fru','1 taza',140,62,2,14,.7,'blueberries'],
 manzana:['Manzana','fru','1 unidad',180,95,.5,25,.3,'red_apple'],
 pera:['Pera','fru','1 unidad',180,100,.6,27,.2,'pear'],
 durazno:['Durazno','fru','1 unidad',150,59,1.4,14,.4,'peach'],
 pina:['Piña','fru','1 taza',165,82,.9,22,.2,'pineapple'],
 papaya:['Papaya','fru','1 taza',145,62,.7,16,.4,'melon'],
 maracuya:['Maracuyá','fru','1 unidad',18,17,.4,4,.1,'tangerine'],
 aceite:['Aceite','des','1 cucharadita',5,40,0,0,4.5,'olive'],
 mantequilla:['Mantequilla','des','1 cucharadita',5,34,0,0,3.8,'butter'],
 mani:['Crema de maní Nuthos','d1','1 cucharadita',10,59,2.5,2,5,'peanuts'],
 chia:['Chía','des','1 cucharada',12,58,2,5,3.7,'seedling'],
 cocoa:['Cocoa sin azúcar','des','1 cucharada',7,16,1.4,4,1,'chocolate_bar'],
 gelatina:['Gelatina sin sabor Kedeli','d1','1 sobre',7,23,6,0,0,'jar'],
 gelline:['Gelatina Line Kedeli','d1','1 porción',10,10,1.5,.5,0,'jar'],
 gelnatri:['Snack gelatina light Natri','d1','1 vasito',110,10,1,1,0,'jar'],
 arequipe:['Arequipe sin azúcar Natri','d1','2 cucharadas',30,71,1.5,14,1,'honey_pot'],
 mermelada:['Mermelada sin azúcar Natri','d1','1 cucharada',20,30,0,8,0,'jar'],
 canela:['Canela en polvo','des','1 pizca',1,2,0,.5,0,'herb'],
 vainilla:['Esencia de vainilla','des','1 cucharadita',4,0,0,0,0,'jar'],
 salsatom:['Salsa de tomate sin azúcar','des','1 cucharada',15,10,.2,2,0,'tomato'],
 coco:['Coco deshidratado','des','1 cucharada',5,33,.3,1.2,3.2,'coconut'],
 choco70:['Chocolate 70 %','des','2 cuadritos',20,120,2,9,9,'chocolate_bar'],
 syrup:['Syrup sin azúcar','ara','1 cucharada',15,5,0,1,0,'honey_pot'],
 tajin:['Tajín','sup','1 pizca',1,0,0,0,0,'hot_pepper'],
 levadura:['Levadura nutricional','sup','1 cucharada',5,20,2.5,1.5,.2,'salt'],
 sal:['Sal y especias','des','1 pizca',1,0,0,0,0,'salt'],
 cafe:['Café','des','1 taza',240,2,.3,0,0,'hot_beverage'],
 salsasoya:['Salsa soya baja en sodio','des','1 cucharada',15,10,1,1,0,'jar'],
 stevia:['Endulzante (Azana o stevia)','end','al gusto',0,0,0,0,0,'droplet'],
};
const CATS = {pro:['Proteínas','poultry_leg'],lac:['Lácteos','glass_of_milk'],har:['Harinas y granos','bread'],ver:['Verduras','broccoli'],fru:['Frutas','strawberry'],des:['Despensa','jar'],end:['Endulzantes','droplet'],d1:['Productos D1','shopping_bags'],ara:['Productos Ara','shopping_cart'],sup:['Supermercado','package']};
/* lo que no hay al empezar (el resto está "hay"); "poco" = queda poco */
const NO = 'sardina higado camaron kani proteina pernil cerdo palmito edamame berenjena champi palitoq babybel levadura pepinillo aceituna mora durazno maracuya kumis salmas oblea codorniz'.split(' ');
const POCO = 'yogur zanahoria fresa queso aguacate mani granola'.split(' ');

const UT = {af:['Air fryer','#airfryer'],lic:['Licuadora','#licuadora'],hor:['Horno','#horno'],mic:['Microondas','#micro'],sar:['Sartén','shallow_pan_of_food'],olla:['Olla a presión','pot_of_food'],sw:['Sandwichera','waffle'],nev:['Solo nevera','snowflake']};

/* ---------- Recetas ----------
   id | nombre | momento | ilustración | ingredientes (clave*cantidad) | utensilio | filtros | tamaño | etiquetas | minutos | pasos (;) */
const RAW = `
d1|Arepa con huevos pericos y queso|des|flatbread|arepa huevo*2 tomate*.5 cebolla*.5 queso leche|sar|sal ques|1 plato + 1 vaso|una-harina proteina|15|Sofríe el tomate y la cebolla en la sartén con un chorrito de agua;Agrega los huevos y revuelve suave;Calienta la arepa y sírvela con el queso y el perico encima;Acompaña con el vaso de leche
d2|Calentado sin arroz|des|shallow_pan_of_food|frijol huevo*2 arepa*.5 aguacate|sar|sal|1 plato grande|una-harina proteina|12|Calienta los fríjoles en la sartén hasta que sequen un poco;Haz los huevos fritos con una gota de aceite;Sirve con la media arepa y el aguacate
d3|Pancakes de avena y banano|des|pancakes|avena*2 huevo*2 banano yogur*.5 arequipe*.5|lic|dul|3 pancakes|una-harina proteina|15|Licúa la avena, los huevos y medio banano;Haz los pancakes en la sartén caliente;Sirve con el yogur, el resto del banano y el arequipe
d4|Omelette de espinaca con tostadas|des|cooking|huevo*3 espinaca queso pan*2 fresa|sar|sal ques|1 omelette + 2 tostadas|una-harina proteina|12|Bate los huevos con sal;Cocina la espinaca un minuto y agrega los huevos;Rellena con el queso y dobla;Sirve con las tostadas y las fresas
d5|Bowl de yogur griego con granola y fruta|des|bowl_with_spoon|yogur*1.5 granola*4 banano chia|nev|dul cre lac fru|1 bowl grande|proteina|5|Sirve el yogur en un bowl;Pon encima el banano en rodajas;Termina con la granola y la chía
d6|Tostadas multigrano con huevo y aguacate|des|bread|pan*2 huevo*2 aguacate leche|sar|sal|2 tostadas + 1 vaso|una-harina|10|Tuesta el pan;Machaca el aguacate con limón y sal;Pon encima los huevos a tu gusto;Acompaña con la leche
d7|Waffle de avena en la sandwichera|des|waffle|avena*2 huevo*2 clara*2 banano*.5 arequipe|sw|dul|2 waffles|una-harina proteina viral|10|Licúa la avena, los huevos, las claras y el banano;Vierte en la sandwichera con placa de waffles;Cocina 4 minutos;Sirve con el arequipe
d8|Chaffle de huevo y queso con jamón|des|sandwich|huevo*2 mozza jamon*3 tomate pan leche|sw|sal ques|1 sánduche + 1 vaso|proteina viral|10|Mezcla los huevos con el queso rallado;Cocina en la sandwichera hasta que dore;Arma el sánduche con el jamón, el tomate y el pan;Acompaña con la leche
d9|Avena de la noche de cocoa|des|bowl_with_spoon|avena*2 leche yogur*.5 cocoa chia banano*.5|nev|dul cho fri lac|1 frasco grande|viral|5|Mezcla todo en un frasco menos el banano;Déjalo en la nevera toda la noche;En la mañana ponle el banano encima
d10|Arepa de avena y huevo con queso|des|flatbread|avena*1.5 huevo*2 queso mango|sar|sal ques|2 arepitas + fruta|una-harina viral|15|Mezcla la avena molida con los huevos y sal;Forma arepitas y ásalas en la sartén;Rellena con el queso;Acompaña con el mango
d11|Huevos revueltos con chocolate y arepa|des|teacup_without_handle|huevo*3 tomate cebolla*.5 arepa leche cocoa*1.5 stevia|sar|sal cal|1 plato + 1 taza|una-harina proteina|15|Revuelve los huevos con el tomate y la cebolla;Calienta la leche con la cocoa y endulza;Sirve con la arepa asada
d12|Batido de proteína con tostadas|des|cup_with_straw|proteina leche banano pan*2 qcrema|lic|dul fri|1 vaso grande + 2 tostadas|proteina|5|Licúa la proteína con la leche, el banano y hielo;Tuesta el pan y úntale el queso crema
d13|Tamal ligero de pollo|des|tamale|arepa*1.5 pechuga*.6 arveja*.5 zanahoria*.5 huevo|olla|sal cal|1 tamal|una-harina|60|Haz una masa con la harina de arepa y caldo;Rellena con el pollo, la arveja, la zanahoria y el huevo;Envuelve en hoja y cocina en la olla a presión 25 minutos
d14|Wrap de huevo con jamón y espinaca|des|burrito|huevo*3 jamon*2 espinaca queso fresa|sar|sal ques|1 wrap grande|proteina viral|10|Bate los huevos y cocínalos como una tortilla delgada;Rellena con el jamón, la espinaca y el queso;Enrolla y acompaña con las fresas
a1|Sudado de pollo con papa|alm|pot_of_food|pechuga*1.3 papa*1.5 tomate cebolla*.5 aceite aguacate lechuga|olla|sal cal|1 plato grande|una-harina proteina|35|Sofríe el tomate y la cebolla con el aceite;Agrega el pollo y la papa con un poco de agua;Tapa y deja sudar 25 minutos;Sirve con la ensalada y el aguacate
a2|Carne molida con verduras y arroz|alm|curry_rice|carne*1.3 zanahoria calabacin*.5 arroz*2 aceite aguacate lechuga|sar|sal|1 plato grande|una-harina proteina|25|Dora la carne con el aceite y sal;Agrega la zanahoria y el calabacín picados;Cocina 10 minutos;Sirve con el arroz, la ensalada y el aguacate
a3|Lentejas con huevo y arroz|alm|beans|lenteja huevo*2 arroz*1.5 tomate aceite|olla|sal cal|1 plato grande|una-harina|40|Cocina las lentejas en la olla a presión con el tomate;Haz los huevos;Sirve con el arroz y una ensalada
a4|Fríjoles con carne y ensalada|alm|beans|frijol carne arroz aguacate lechuga tomate|olla|sal cal|1 plato grande|una-harina proteina|45|Cocina los fríjoles en la olla a presión;Dora la carne con cebolla;Sirve con el arroz, la ensalada y el aguacate
a5|Pescado con papa y ensalada|alm|fish|pescado*1.3 papa*2 lechuga tomate limon aceite aguacate|af|sal|1 plato grande|una-harina proteina|25|Adoba el pescado con limón, ajo y sal;Ásalo en la air fryer 12 minutos;Cocina la papa;Sirve con la ensalada y el aguacate
a6|Arroz con pollo ligero|alm|cooked_rice|pechuga arroz*2 arveja zanahoria pimenton aceite|olla|sal cal|1 plato grande|una-harina proteina|35|Desmecha el pollo cocido;Sofríe las verduras con el aceite;Mezcla con el arroz y el pollo;Deja integrar 5 minutos
a7|Pechuga con puré de coliflor y papa|alm|poultry_leg|pechuga*1.3 coliflor papa mantequilla brocoli aguacate|sar|sal cre|1 plato grande|una-harina proteina viral|30|Cocina la coliflor y la papa y hazlas puré con la mantequilla;Asa la pechuga con sal y ajo;Sirve con el brócoli y el aguacate
a8|Pasta de calabacín a la boloñesa|alm|spaghetti|carne*1.3 calabacin*1.5 salsatom*3 pasta parme*2 aceite|sar|sal ques|1 plato grande|una-harina viral|25|Haz tiras de calabacín y mézclalas con la pasta;Dora la carne con la salsa de tomate;Sirve encima con el parmesano
a9|Burritos en hoja de lechuga|alm|burrito|carne*1.3 frijol*.5 lechuga tomate aguacate queso|sar|sal ques|4 burritos|proteina viral|20|Dora la carne con especias;Calienta los fríjoles;Rellena las hojas de lechuga con todo
a10|Cerdo en salsa con yuca|alm|bacon|cerdo*1.3 yuca tomate cebolla*.5 aguacate lechuga aceite|olla|sal cal|1 plato grande|una-harina proteina|40|Cocina la yuca en la olla a presión;Dora el cerdo y agrega el tomate y la cebolla;Sirve con la ensalada y el aguacate
a11|Lasaña de berenjena|alm|shallow_pan_of_food|carne*1.3 berenjena*2 salsatom*3 mozza*2 pan|hor|sal ques|1 porción grande|proteina viral|45|Corta la berenjena en láminas y ásalas;Arma capas con la carne en salsa y el queso;Hornea 20 minutos;Acompaña con una tostada
a12|Hígado encebollado con arroz|alm|cut_of_meat|higado*1.3 cebolla arroz*1.5 tomate aguacate|sar|sal|1 plato grande|una-harina proteina|20|Asa el hígado a fuego alto;Agrega la cebolla en plumas;Sirve con el arroz, el tomate y el aguacate
a13|Soya texturizada en salsa con arroz|alm|curry_rice|soya*2 salsatom*3 zanahoria arveja arroz*2 aceite aguacate|sar|sal|1 plato grande|una-harina proteina|25|Hidrata la soya en agua caliente;Sofríela con la salsa y las verduras;Sirve con el arroz y el aguacate
a14|Atún encebollado con papa criolla|alm|canned_food|atun*1.2 cebolla tomate criolla*2 aguacate lechuga|sar|sal|1 plato grande|una-harina proteina|15|Sofríe la cebolla y el tomate;Agrega el atún;Sirve con la papa criolla, la ensalada y el aguacate
s1|Sancocho de pollo ligero|sopa|steaming_bowl|pernil papa yuca*.5 mazorca cilantro aguacate|olla|sal cal|1 plato hondo grande|sopa-aguada|50|Cocina el pollo en mucha agua con cebolla y ajo;Agrega la papa, la yuca y la mazorca;Cocina hasta que ablanden;Termina con cilantro y sirve con aguacate
s2|Sopa de verduras con pollo|sopa|steaming_bowl|pechuga zanahoria calabacin papa*.5 repollo habichuela arepa*.5|olla|sal cal|1 plato hondo grande|sopa-aguada proteina|35|Cocina el pollo en agua con sal;Agrega todas las verduras;Deja hervir 15 minutos;Acompaña con media arepa
s3|Consomé con huevo|sopa|steaming_bowl|huevo*2 pechuga*.5 criolla cilantro|olla|sal cal|1 plato hondo grande|sopa-aguada|25|Haz un caldo con el pollo;Agrega la papa criolla;Rompe los huevos dentro del caldo hirviendo;Termina con cilantro
s4|Sopa de lentejas|sopa|steaming_bowl|lenteja zanahoria papa*.5 tomate huevo|olla|sal cal|1 plato hondo grande|sopa-aguada|35|Cocina las lentejas con bastante agua;Agrega la zanahoria, la papa y el tomate;Sirve con un huevo duro en rodajas
s5|Sopa de pasta con repollo|sopa|steaming_bowl|pasta pechuga*.8 repollo zanahoria|olla|sal cal|1 plato hondo grande|sopa-aguada|25|Cocina el pollo en agua;Agrega la pasta y las verduras;Deja hervir hasta que la pasta esté blanda
s6|Crema de ahuyama con pollo|sopa|steaming_bowl|ahuyama*2 pechuga leche*.5 cebolla*.5|lic|sal cal cre|1 plato hondo grande|sopa-aguada proteina|30|Cocina la ahuyama con la cebolla;Licúa con la leche;Sirve con el pollo desmechado encima
s7|Caldo de costilla desgrasado|sopa|oden|cerdo papa cilantro cebolla*.5|olla|sal cal|1 plato hondo grande|sopa-aguada|40|Cocina la carne en la olla a presión;Enfría y quítale la grasa de encima;Agrega la papa y el cilantro
s8|Sopa de arroz con verduras|sopa|steaming_bowl|arroz pechuga*.7 zanahoria arveja habichuela|olla|sal cal|1 plato hondo grande|sopa-aguada|30|Cocina el pollo en agua;Agrega el arroz y las verduras;Deja espesar un poquito
s9|Mondongo ligero|sopa|steaming_bowl|cerdo*.8 papa zanahoria arveja cilantro|olla|sal cal|1 plato hondo grande|sopa-aguada|60|Cocina el mondongo bien lavado en la olla a presión;Agrega la carne, la papa y las verduras;Termina con cilantro
c1|Wrap integral de pollo|cena|burrito|tortilla*2 pechuga lechuga tomate qcrema|sar|sal|2 wraps|una-harina proteina|10|Calienta las tortillas;Úntalas con queso crema;Rellena con el pollo, la lechuga y el tomate
c2|Ensalada de atún con galletas|cena|green_salad|atun tomate pepino aguacate huevo saltin|nev|sal fri|1 bowl grande|una-harina proteina|10|Pica el tomate, el pepino y el huevo duro;Mezcla con el atún, limón y sal;Sirve con el aguacate y las galletas
c3|Tortilla de verduras con pan|cena|cooking|huevo*3 clara*2 espinaca champi pimenton queso pan|sar|sal ques|1 tortilla grande|una-harina proteina|15|Sofríe las verduras;Agrega los huevos batidos;Tapa y cocina a fuego bajo;Sirve con el queso y una tostada
c4|Pizza en tortilla integral|cena|pizza|tortilla*2 salsatom*3 mozza*2 jamon*3 champi|af|sal ques|2 pizzas|una-harina viral|12|Unta la salsa en las tortillas;Pon el queso, el jamón y los champiñones;Lleva a la air fryer 6 minutos
c5|Pizza con base de pollo|cena|pizza|pechuga*1.3 huevo mozza*1.5 salsatom*3 pimenton|hor|sal ques|1 pizza mediana|proteina viral|30|Muele el pollo con el huevo y sal;Extiende como base y hornea 15 minutos;Agrega la salsa, el queso y el pimentón;Hornea 8 minutos más
c6|Arroz de coliflor con pollo|cena|curry_rice|coliflor*2 pechuga*1.2 huevo zanahoria arveja salsasoya aceite|sar|sal|1 plato grande|proteina viral|20|Ralla la coliflor como si fuera arroz;Sofríe las verduras y el pollo;Agrega la coliflor, el huevo y la salsa soya
c7|Empanadas de tortilla en air fryer|cena|dumpling|tortilla*2 carne papa*.5 tomate|af|sal cru|4 empanadas|una-harina viral|20|Haz un guiso con la carne, la papa y el tomate;Rellena medias tortillas y ciérralas con un palillo;Ásalas en la air fryer 8 minutos
c8|Sánduche tostado de pollo desmechado|cena|sandwich|pan*2 pechuga mozza tomate lechuga|sw|sal ques|1 sánduche grande|una-harina proteina|10|Arma el sánduche con el pollo, el queso y el tomate;Tuéstalo en la sandwichera;Sirve con lechuga
c9|Quesadilla integral con fríjol|cena|stuffed_flatbread|tortilla*2 mozza*2 frijol*.5 tomate cebolla*.5|sw|sal ques|2 quesadillas|una-harina|10|Rellena las tortillas con el queso y los fríjoles;Tuesta en la sandwichera;Sirve con pico de gallo
c10|Tacos en lechuga con camarón|cena|taco|camaron*1.5 lechuga aguacate tomate limon tortilla|sar|sal|4 tacos|proteina|15|Saltea los camarones con ajo y limón;Sirve en hojas de lechuga;Acompaña con el aguacate y una tortilla
c11|Arepa rellena tostada|cena|flatbread|arepa pechuga*.8 queso aguacate tomate|sw|sal ques|1 arepa grande|una-harina proteina|10|Abre la arepa y rellénala con el pollo y el queso;Tuéstala en la sandwichera;Acompaña con el aguacate
c12|Pan nube con jamón|cena|bread|huevo*3 qcrema*2 jamon*3 tomate lechuga|hor|sal|4 panecitos|proteina viral|25|Bate las claras a punto de nieve;Mezcla las yemas con el queso crema y únelas suave;Hornea 20 minutos;Rellena con el jamón y el tomate
c13|Pasta de repollo con pollo|cena|spaghetti|repollo*2 pechuga salsatom*3 parme*2 aceite|sar|sal ques|1 plato grande|proteina viral|15|Corta el repollo en tiras finas como pasta;Saltéalo con el aceite;Agrega el pollo y la salsa;Termina con parmesano
c14|Hamburguesa en pan nube|cena|hamburger|carne*1.3 huevo*2 qcrema lechuga tomate|hor|sal|1 hamburguesa|proteina viral|25|Haz pan nube con los huevos y el queso crema;Asa la carne;Arma la hamburguesa con lechuga y tomate
g1|Bebida de proteína con fresas|algo|cup_with_straw|proteina almendra fresa|lic|dul fri fru|1 vaso grande|proteina|3|Licúa todo con hielo
g2|Yogur con granola casera|algo|bowl_with_spoon|yogur granola*3|nev|dul lac cre|1 taza|proteina|2|Sirve el yogur y pon encima la granola
g3|Huevos duros con manzana|algo|egg|huevo*2 manzana|olla|sal|2 huevos + 1 fruta|proteina|12|Cocina los huevos 10 minutos;Pélalos y acompaña con la manzana
g4|Sánduche pequeño de pavo|algo|sandwich|pan jamon*2 qcrema tomate|nev|sal|½ sánduche|una-harina|5|Unta el queso crema;Arma con el jamón y el tomate
g5|Bebida de proteína Natri con banano|algo|beverage_box|natriprot banano*.5|nev|dul fri lac|1 botella + fruta|proteina d1|1|Lista para tomar
g6|Kumis con fresas|algo|baby_bottle|kumis fresa|lic|dul fri lac fru|1 vaso grande||3|Licúa el kumis con las fresas
g7|Palitos de queso con tomates cherry|algo|cheese_wedge|palitoq*2 cherry|nev|sal ques|2 palitos + 1 taza|ara|1|Sirve los palitos con los tomates
g8|Atún con galletas de arroz|algo|canned_food|atun*.5 garroz*3 limon|nev|sal cru|3 galletas|proteina|5|Mezcla el atún con limón y sal;Sirve encima de las galletas
g9|Pera con crema de maní|algo|pear|pera mani|nev|dul fru|1 pera|d1|2|Corta la pera en tajadas y úntalas con la crema de maní
g10|Edamames con sal y limón|algo|pea_pod|edamame*1.5 limon sal|olla|sal|1 bowl|proteina|8|Cocina los edamames 5 minutos;Ponles sal y limón
g11|Kanikama con pepino y dip de yogur|algo|fried_shrimp|kani pepino yogur*.5 limon|nev|sal fri|1 plato|proteina|5|Corta el pepino en bastones;Mezcla el yogur con limón y sal;Sirve con los palitos de cangrejo
g12|Papaya con yogur y chía|algo|melon|papaya yogur*.7 chia|nev|dul fru lac|1 bowl|proteina|3|Pica la papaya;Ponle el yogur y la chía encima
g13|Huevos de codorniz con fruta|algo|egg|codorniz*2 durazno|olla|sal|6 huevitos + 1 fruta||10|Cocina los huevitos 4 minutos;Sirve con el durazno
g14|Rollitos de pavo con queso y pepino|algo|bacon|jamon*3 qcrema pepino*.5|nev|sal|6 rollitos|proteina|5|Unta el jamón con queso crema;Pon un bastón de pepino y enrolla
k1|Crispetas de canela y stevia|ant|popcorn|maiz canela stevia|mic|dul cru|3 tazas|cri|5|Haz el maíz en una bolsa de papel en el microondas;Espolvorea la canela y el endulzante
k2|Crispetas de cocoa|ant|popcorn|maiz cocoa stevia|mic|dul cru cho|3 tazas|cri|5|Haz el maíz en el microondas;Mezcla con la cocoa y el endulzante en una bolsa y agita
k3|Crispetas con arequipe sin azúcar|ant|popcorn|maiz arequipe*.5|mic|dul cru|3 tazas|cri d1|5|Haz el maíz;Calienta el arequipe 10 segundos y báñalas
k4|Crispetas dulce-saladas|ant|popcorn|maiz mantequilla*.5 stevia sal|mic|dul sal cru|3 tazas|cri|5|Haz el maíz;Ponle la mantequilla derretida, sal y endulzante
k5|Crispetas de limón y pimienta|ant|popcorn|maiz limon sal|mic|sal cru|3 tazas|cri|5|Haz el maíz;Ponle ralladura de limón, pimienta y sal
k6|Crispetas tipo cine|ant|popcorn|maiz mantequilla sal|mic|sal cru|3 tazas|cri|5|Haz el maíz;Báñalas con muy poca mantequilla derretida y sal
k7|Crispetas con parmesano|ant|popcorn|maiz parme*2 levadura|mic|sal cru ques|3 tazas|cri|5|Haz el maíz;Espolvorea el parmesano y la levadura nutricional
k8|Crispetas en vaso con yogur y fresas|ant|popcorn|maiz*.5 yogur*.5 fresa*.5|mic|dul cru lac fru|1 vaso grande|cri|5|Pon capas de yogur, fresas y crispetas en un vaso
k9|Crispetas con syrup tipo caramelo|ant|popcorn|maiz syrup|mic|dul cru|3 tazas|cri ara|5|Haz el maíz;Báñalo con el syrup tibio
k10|Crispetas con Tajín|ant|popcorn|maiz tajin limon|mic|sal cru|3 tazas|cri|5|Haz el maíz;Ponle limón y Tajín
k11|Helado de banano con cocoa|ant|soft_ice_cream|banano cocoa almendra*.5|lic|dul fri cho cre|1 taza grande|hel|5|Congela el banano en rodajas;Licúalo con la cocoa y un chorrito de bebida de almendras
k12|Paleta de mango|ant|shaved_ice|mango limon|nev|dul fri fru|2 paletas|hel|5|Licúa el mango con limón;Congela en moldes de paleta
k13|Helado de fresa con yogur|ant|ice_cream|fresa yogur*.5 stevia|lic|dul fri fru lac cre|1 taza grande|hel|5|Licúa las fresas congeladas con el yogur y el endulzante
k14|Paleta de durazno|ant|shaved_ice|durazno*2 yogur*.3|lic|dul fri fru|2 paletas|hel|5|Licúa y congela en moldes
k15|Helado de mora con yogur|ant|ice_cream|mora yogur*.5 stevia|lic|dul fri fru lac cre|1 taza grande|hel|5|Licúa las moras congeladas con el yogur
k16|Paleta de piña con maracuyá|ant|shaved_ice|pina maracuya stevia|lic|dul fri fru|2 paletas|hel|5|Licúa la piña con la pulpa de maracuyá;Congela en moldes
k17|Helado de yogur griego con arequipe|ant|ice_cream|yogur arequipe|nev|dul fri lac cre|1 taza grande|hel d1|5|Mezcla el yogur con el arequipe;Congela 2 horas revolviendo cada 30 minutos
k18|Bocaditos de yogur congelado con fresa|ant|strawberry|yogur*.7 fresa*.5 stevia|nev|dul fri lac fru|12 bocaditos|hel viral|5|Mezcla el yogur con el endulzante;Pon cucharaditas en una bandeja con un pedacito de fresa;Congela 2 horas
k19|Mousse de cocoa con yogur griego|ant|chocolate_bar|yogur cocoa gelatina*.5 stevia|nev|dul cho fri lac cre|1 copa grande|pos viral|10|Disuelve la gelatina en un poquito de agua caliente;Mezcla con el yogur, la cocoa y el endulzante;Enfría 2 horas
k20|Mousse de maracuyá|ant|custard|yogur maracuya gelatina*.5 stevia|nev|dul fri lac cre fru|1 copa grande|pos|10|Disuelve la gelatina;Mezcla con el yogur, la pulpa y el endulzante;Enfría 2 horas
k21|Cheesecake en vaso|ant|shortcake|yogur qcrema granola*4 fresa*.5 stevia|nev|dul fri lac cre|1 vaso grande|pos viral|10|Pon la granola en el fondo del vaso;Bate el yogur con el queso crema y el endulzante;Sirve encima con las fresas
k22|Cheesecake de arequipe sin azúcar|ant|birthday_cake|yogur qcrema arequipe garroz|nev|dul fri lac cre|1 vaso grande|pos d1|10|Tritura la galleta de base;Bate el yogur con el queso crema;Termina con el arequipe
k23|Gelatina con yogur|ant|custard|gelline yogur*.7|nev|dul fri lac|1 copa grande|pos d1|10|Prepara la gelatina con la mitad del agua;Cuando esté tibia mézclala con el yogur;Enfría
k24|Fresas con arequipe sin azúcar|ant|strawberry|fresa*1.5 arequipe|nev|dul fru|1 bowl grande|pos d1|3|Lava y corta las fresas;Báñalas con el arequipe
k25|Fresas con crema ligera|ant|strawberry|fresa*1.5 yogur*.5 vainilla stevia|nev|dul fru lac cre|1 bowl grande|pos|5|Bate el yogur con vainilla y endulzante;Sirve sobre las fresas
k26|Arroz con leche ligero|ant|bowl_with_spoon|arroz leche canela stevia|olla|dul cal lac cre|1 taza grande|pos|25|Cocina el arroz en la leche con canela;Endulza al final
k27|Flan ligero|ant|custard|huevo leche*.5 stevia vainilla|hor|dul fri lac cre|1 flan grande|pos|40|Licúa el huevo con la leche, el endulzante y la vainilla;Hornea a baño maría 30 minutos;Enfría
k28|Tres leches en vaso|ant|birthday_cake|avena*.7 huevo leche*.5 lechepolvo stevia|mic|dul fri lac cre|1 vaso grande|pos|10|Haz un bizcocho de avena y huevo en el microondas;Báñalo con la leche mezclada con la leche en polvo y endulzante;Enfría
k29|Merengón ligero con yogur y fruta|ant|cupcake|clara*2 yogur*.7 fresa*.5 mango*.5 stevia|hor|dul fri lac fru|1 copa grande|pos|50|Bate las claras con endulzante y hornea como merengue;Sirve con el yogur y la fruta picada
k30|Pudín de chía|ant|bowl_with_spoon|chia*2 almendra cocoa*.5 fresa*.5|nev|dul fri cre cho|1 frasco|pos viral|5|Mezcla la chía con la bebida de almendras y la cocoa;Deja en la nevera toda la noche;Sirve con fresas
k31|Mug cake de cocoa y avena|ant|cupcake|avena huevo cocoa leche*.3 stevia|mic|dul cal cho|1 taza grande|hor viral|5|Mezcla todo en una taza;Microondas 90 segundos
k32|Brownie en taza|ant|chocolate_bar|avena huevo cocoa*1.5 mani*.5 yogur*.3 stevia|mic|dul cal cho|1 taza grande|hor viral|5|Mezcla todo en una taza;Microondas 80 segundos;Déjalo reposar un minuto
k33|Galletas de avena y banano|ant|cookie|avena banano*.5 canela|af|dul cru|4 galletas|hor|15|Machaca el banano con la avena;Forma galletas;Air fryer 10 minutos a 170 °C
k34|Waffles de avena|ant|waffle|avena huevo banano*.5 leche*.2|sw|dul cal|2 waffles|hor|10|Licúa todo;Cocina en la sandwichera 4 minutos
k35|Muffins de banano|ant|cupcake|avena banano*.5 clara*2 yogur*.3 canela|af|dul cal|2 muffins|hor|20|Licúa todo;Vierte en moldecitos;Air fryer 12 minutos
k36|Obleas con arequipe y fresa|ant|moon_cake|oblea arequipe fresa*.5|nev|dul cru|1 oblea grande|hor d1|3|Unta el arequipe entre las obleas;Agrega fresa picada
k37|Galletas de crema de maní|ant|cookie|mani*1.5 avena*.5 clara stevia|af|dul cru|4 galletas|hor d1|15|Mezcla todo;Forma galletas;Air fryer 8 minutos
k38|Manzana asada con canela|ant|red_apple|manzana canela yogur*.3|af|dul cal fru|1 manzana grande|hor|15|Corta la manzana en gajos con canela;Air fryer 10 minutos;Sirve con yogur
k39|Avena horneada de banano y chocolate|ant|pie|avena*1.3 banano*.7 huevo cocoa yogur*.5|hor|dul cal cho|1 molde individual|hor viral|30|Mezcla todo;Hornea 20 minutos a 180 °C
k40|Chips de manzana con canela|ant|green_apple|manzana canela|af|dul cru fru|1 bowl grande|hor|25|Corta la manzana muy delgada;Air fryer a 150 °C 15 minutos
k41|Pan de banano|ant|bread|avena banano*.7 huevo yogur*.3 canela|hor|dul cal|2 tajadas gruesas|hor|40|Licúa todo;Hornea 30 minutos en molde pequeño
k42|Maduro asado con queso|ant|roasted_sweet_potato|maduro queso|af|dul cal ques|1 maduro|hor|15|Abre el maduro y ásalo 10 minutos;Rellénalo con el queso y gratina
k43|Gelatina con fruta|ant|custard|gelline fresa*.5 mango*.3|nev|dul fri fru|1 copa grande|gel d1|10|Prepara la gelatina;Agrega la fruta picada antes de que cuaje
k44|Gomitas sin azúcar|ant|candy|gelatina gelline|nev|dul fri|20 gomitas|gel viral|10|Disuelve las dos gelatinas en poca agua;Vierte en moldecitos;Enfría 1 hora
k45|Gelatina de yogur|ant|custard|gelline yogur*.7|nev|dul fri lac cre|1 copa grande|gel|10|Prepara la gelatina con media agua;Licúala con el yogur;Enfría
k46|Gelatina mosaico|ant|custard|gelline*2 yogur*.7 gelatina*.5|nev|dul fri lac cre|1 porción grande|gel|20|Prepara dos sabores de gelatina y córtalos en cubitos;Mezcla el yogur con la gelatina sin sabor;Une todo y enfría
k47|Chocolate caliente|ant|hot_beverage|leche cocoa*1.5 canela stevia|sar|dul cal cho lac|1 taza grande|beb|5|Calienta la leche con la cocoa y la canela;Endulza al gusto
k48|Malteada de proteína con banano|ant|cup_with_straw|proteina leche banano|lic|dul fri lac|1 vaso grande|beb proteina|3|Licúa todo con mucho hielo
k49|Avena fría|ant|cup_with_straw|avena leche canela stevia|lic|dul fri lac|1 vaso grande|beb|10|Cocina la avena con la leche y canela;Enfría y licúa
k50|Café frío cremoso|ant|bubble_tea|cafe almendra stevia|lic|dul fri|1 vaso grande|beb viral|3|Licúa el café frío con la bebida de almendras y hielo
k51|Yogur batido con fresa|ant|baby_bottle|kumis fresa|lic|dul fri lac fru|1 vaso grande|beb|3|Licúa el kumis con las fresas
k52|Chips de verduras en air fryer|ant|french_fries|calabacin zanahoria aceite*.5 sal|af|sal cru|1 bowl grande|sal|20|Corta las verduras muy delgadas;Ponles aceite y sal;Air fryer 12 minutos
k53|Papas a la francesa en air fryer|ant|french_fries|papa*1.5 aceite sal|af|sal cru cal|1 plato|sal|20|Corta las papas en bastones;Ponles el aceite y sal;Air fryer 15 minutos
k54|Nachos con pico de gallo|ant|taco|tortilla tomate cebolla*.5 cilantro limon|af|sal cru|1 plato|sal|10|Corta la tortilla en triángulos y tuéstala;Pica el tomate, la cebolla y el cilantro con limón
k55|Garbanzos tostados|ant|falafel|garbanzo*.5 sal aceite*.3|af|sal cru|1 taza|sal|20|Seca los garbanzos;Ponles especias;Air fryer 15 minutos
k56|Edamames con sal y limón|ant|pea_pod|edamame*1.5 sal limon|olla|sal|1 bowl|sal|8|Cocina 5 minutos;Ponles sal y limón
k57|Pepinillos y cherry con dip de yogur|ant|cucumber|cherry pepinillo yogur*.5 limon|nev|sal fri cre|1 plato|sal|5|Mezcla el yogur con limón, ajo y sal;Sirve con los tomates y los pepinillos
k58|Rollitos de jamón con queso crema|ant|bacon|jamon*4 qcrema|nev|sal ques|4 rollitos|sal|5|Unta cada tajada con queso crema y enrolla
k59|Huevos de codorniz con Tajín|ant|egg|codorniz*2 tajin|olla|sal|6 huevitos|sal|8|Cocina 4 minutos;Pela y ponles Tajín
k60|Palitos de queso con salsa de tomate|ant|cheese_wedge|palitoq*2 salsatom|af|sal ques cal|2 palitos|sal ara|8|Air fryer 5 minutos;Sirve con la salsa
k61|Brócoli asado con parmesano|ant|broccoli|brocoli*2 parme*2 aceite*.5|af|sal ques|1 bowl grande|sal|15|Pon aceite y sal al brócoli;Air fryer 10 minutos;Termina con parmesano
k62|Yogurt bark de fresa y chocolate|ant|chocolate_bar|yogur fresa*.5 choco70*.5|nev|dul fri cho lac|1 placa|viral pos|10|Extiende el yogur en una bandeja;Pon encima fresa y chocolate picados;Congela 2 horas y parte en pedazos
k63|Mousse de 2 ingredientes|ant|custard|gelline yogur|nev|dul fri lac cre|2 copas|viral pos d1|10|Disuelve la gelatina en poquita agua caliente;Bate con el yogur;Enfría 1 hora
k64|Cheesecake de yogur en air fryer|ant|shortcake|yogur huevo qcrema stevia vainilla|af|dul lac cre|1 cheesecake pequeño|viral pos|30|Bate todo;Vierte en un molde pequeño;Air fryer 20 minutos a 150 °C;Enfría
k65|Natilla de proteína|ant|custard|leche proteina*.5 stevia canela|sar|dul fri lac cre|1 copa grande|viral pos proteina|15|Calienta la leche con canela;Agrega la proteína con un poquito de fécula y revuelve hasta espesar;Enfría
`.trim().split('\n').map(l => {
  const [id,n,m,img,ing,ut,f,size,tags,min,steps] = l.split('|');
  const items = ing.split(' ').map(x => { const [k,q] = x.split('*'); return [k, q ? +q : 1]; });
  let k=0,p=0,c=0,g=0;
  for (const [key,q] of items) { const d = I[key]; if (!d) { console.warn('falta ingrediente', key, id); continue; } k+=d[4]*q; p+=d[5]*q; c+=d[6]*q; g+=d[7]*q; }
  return {id,n,m,img,items,ut,f:f.split(' '),size,tags:tags?tags.split(' '):[],min:+min,steps:steps.split(';'),k:Math.round(k/5)*5,p:Math.round(p),c:Math.round(c),g:Math.round(g)};
});

const GROUPS = {cri:['Crispetas','popcorn'],hel:['Helados y paletas','ice_cream'],pos:['Postres lácteos y fríos','shortcake'],hor:['Del horno, air fryer o en taza','cupcake'],gel:['Gelatinas','custard'],beb:['Bebidas','bubble_tea'],sal:['Salados de volumen','french_fries'],viral:['Virales','sparkles']};
const FILT = {fri:'Frío',cal:'Caliente',cho:'Chocolate',cru:'Crujiente',cre:'Cremoso',fru:'Frutal',sal:'Salado',ques:'Quesoso',lac:'Lácteo'};
const MOM = {des:'Desayuno',alm:'Almuerzo',sopa:'Sopa aguada',cena:'Comida de la noche',algo:'Algo',ant:'Antojo'};

/* ---------- Comidas de la calle (Preguntar calorías) ---------- */
const CALLE = [
 ['Empanada de carne frita','1 mediana',230,7,'dumpling'],['Buñuelo','1 mediano',170,4,'doughnut'],['Arepa de chócolo con queso','1 unidad',380,12,'flatbread'],
 ['Salchipapa','1 porción personal',780,18,'french_fries'],['Hamburguesa sencilla','1 unidad',550,27,'hamburger'],['Pizza de queso y jamón','1 porción',290,13,'pizza'],
 ['Perro caliente','1 unidad',450,15,'hot_dog'],['Bandeja paisa','1 plato completo',1450,62,'fork_and_knife_with_plate'],['Helado de crema','1 bola',140,2.5,'ice_cream'],
 ['Pandebono','1 mediano',190,6,'bagel'],['Almojábana','1 mediana',210,7,'bagel'],['Obleas con arequipe y queso','1 unidad',300,6,'moon_cake'],
 ['Chorizo con arepa','1 chorizo + 1 arepita',420,15,'hot_dog'],['Patacón con hogao','1 patacón grande',320,3,'roasted_sweet_potato'],['Tamal tolimense','1 unidad',620,24,'tamale'],
 ['Lechona','1 plato pequeño',650,30,'fork_and_knife_with_plate'],['Arroz chino','1 porción',700,22,'curry_rice'],['Papa rellena','1 unidad',290,9,'potato'],
 ['Pastel de pollo','1 unidad',380,12,'croissant'],['Gaseosa normal','1 botella 400 ml',170,0,'cup_with_straw'],['Cerveza','1 lata',150,1.5,'clinking_glasses'],
 ['Jugo natural en agua con azúcar','1 vaso',120,.5,'cup_with_straw'],['Tinto con azúcar','1 pocillo',35,0,'hot_beverage'],['Mazorcada','1 plato',800,30,'ear_of_corn'],
 ['Churrasco con papas','1 plato',950,55,'cut_of_meat'],['Sushi','8 piezas',350,12,'rice_ball'],['Dona glaseada','1 unidad',260,3,'doughnut'],['Croissant de jamón y queso','1 unidad',360,13,'croissant'],
 ['Pollo asado','¼ de pollo con piel',420,38,'poultry_leg'],['Fresas con crema','1 vaso mediano',380,4,'strawberry'],['Pretzel','1 unidad',380,9,'pretzel'],['Burrito de carne','1 unidad',650,28,'burrito'],
];

/* ---------- Actividad física (MET del Compendio, editables) ---------- */
const ACT = {pesP:['Pesas pesadas (hip thrust, peso muerto, prensa)',5,'#mancu'],pes:['Pesas, varios ejercicios',3.5,'trophy'],cam:['Caminata plana',3.8,'running_shoe'],sub:['Caminata de subida',7,'sun_with_face'],baj:['Caminata de bajada',3.3,'footprints'],esc:['Escaladora del gimnasio',9.3,'fire'],eli:['Elíptica moderada',5,'stopwatch'],pil:['Pilates',2.8,'cherry_blossom'],est:['Estiramientos',2.3,'tulip'],hip:['Hipopresivos',2,'bubbles']};

/* ---------- Rutina ---------- */
const DIAS = {
 A:{n:'Gimnasio · glúteo y femoral',cardio:'Desde la casa: caminata de ida y vuelta (1 h 20 min, con lomas). Desde la U: 20 min de escaladora o de caminata.',ex:[['Hip thrust con barra o máquina','4 × 8–10','pausa de 1 segundo arriba',60],['Peso muerto rumano','3 × 10–12','barra o mancuernas',30],['Curl femoral en máquina','3 × 10–12','',25],['Abducción en máquina','4 × 15–20','espalda recta',45],['Patada sprinter en polea','3 × 12–15','por pierna, desde el pie',15]],act:{pesP:60,sub:40,baj:40}},
 B:{n:'Casa · rutina completa',cardio:'Elíptica: 40 minutos con dos descansos de 10 minutos.',ex:[['Abdominales: table top con extensión de piernas y bicicleta','Pilates','',0],['Puente: básico, a una pierna y toques al mat','Pilates','',0],['Posición diamante: toques de pies','Pilates','',0],['Posición pilates: estiramiento, cruce y grandes círculos de piernas','Pilates','',0],['Cuadrupedia: rebotes con patada a 90°, arcoíris, flexión y pulsos','Pilates','',0],['Plancha: flexiones con codos pegados y pulls frontales','Pilates','',0],['Lateral: elevación, extensión, círculos de rodilla, up & down y pulsos','Pilates','',0],['Estiramiento al frente sentada y respiración','Pilates','',0],['Hipopresivos: Atenea baja, media y alta, y Artemisa','15 min','con el estómago vacío',0]],act:{pil:35,hip:15,eli:40}},
 C:{n:'Gimnasio · espalda, brazos y abdomen',cardio:'Caminata de ida y vuelta al gimnasio, o una más corta.',ex:[['Jalón al pecho cerrado','3 × 10–12','',35],['Press de pecho','3 × 10–12','máquina o mancuernas',20],['Remo cerrado','3 × 10–12','con apoyo en el pecho',30],['Press de hombro con mancuernas','3 × 10–12','sentada',6],['Pull over en polea alta','3 × 12–15','',15],['Face pull en polea','3 × 12–15','',10],['Biserie: curl de bíceps + extensión de tríceps en polea','3 × 12 c/u','',10],['Crunch en polea o en el suelo','3 × 15–20','bota el aire al subir',0]],act:{pes:60,cam:40}},
 D:{n:'Gimnasio · cuádriceps y glúteo',cardio:'Caminata de ida y vuelta al gimnasio, o una caminata corta.',ex:[['Prensa de piernas','4 × 10–12','',80],['Hip thrust','3 × 10–12','',55],['Extensión de cuádriceps','4 × 12–15','',30],['Patada en polea con pierna recta','3 × 12–15','por pierna',12],['Opcional: sentadilla búlgara apoyando una mano','2–3 × 8–10','por pierna',0]],act:{pesP:60,cam:40}},
};
const SEMANA = ['B','A','B','C','B','D','-']; // lunes a domingo

/* ---------- Proteínas: precio aprox. del paquete y cuántas porciones trae ---------- */
const PROTE = [
 ['soya','Soya texturizada','500 g',5000,20,'D1 · Ara'],['lenteja','Lentejas','500 g secas',4500,6,'D1 · Ara · La Abundancia'],['garbanzo','Garbanzos','500 g secos',6000,7,'D1 · Ara'],
 ['pernil','Pernil de pollo','1 kg',12000,8,'Supermercado'],['higado','Hígado de res','500 g',5000,5,'El Comercial'],['pechuga','Pechuga de pollo','1 kg',17000,8,'Supermercado'],
 ['frijol','Fríjoles','500 g secos',6500,7,'D1 · Ara'],['pescado','Tilapia','1 kg',18000,8,'Supermercado'],['cerdo','Cerdo magro','1 kg',20000,10,'Supermercado'],
 ['huevo','Huevos','30 unidades',18000,30,'D1 · La Abundancia'],['carne','Carne molida magra','500 g',11000,5,'Supermercado'],['clara','Claras líquidas','1 litro',12000,30,'Supermercado'],
 ['lechepolvo','Leche en polvo descremada','400 g',17000,20,'D1 · Ara'],['queso','Queso campesino','500 g',12000,16,'La Abundancia'],['yogur','Yogur griego Vita Latti','1 kg',15000,5,'D1'],
 ['proteina','Proteína en polvo','2 lb',120000,30,'Tienda deportiva'],['edamame','Edamames congelados','500 g',10000,6,'D1 · Éxito'],['mozza','Mozzarella light Latti','10 barras',12000,10,'D1'],
 ['jamon','Jamón de pavo','250 g',9000,12,'D1 · Ara'],['camaron','Camarón','400 g',18000,4,'Supermercado'],['codorniz','Huevos de codorniz','24 unidades',6000,8,'D1 · Ara'],
 ['sardina','Sardinas en lata','1 lata',5500,1,'D1 · Ara'],['atun','Atún en agua Carlo Forte','1 lata',6500,1,'D1'],['natriprot','Bebida láctea de proteína Natri','250 ml',5250,1,'D1'],['kani','Palitos de cangrejo','250 g',8000,3.5,'D1 · Ara · Éxito'],
];

/* ---------- Presupuesto y compras ---------- */
const PRESU = {mes:130000,q15:100000,fruver:70000,demas15:30000,demasResto:30000};
const COMPRAS = [ // [nombre, tienda, precio, cantidad, grupo, ilustración, comprado]
 ['Banano (1 mano)','La Abundancia',3500,'1 mano','fruver','banana',1],['Fresas','La Abundancia',6000,'1 libra','fruver','strawberry',1],['Mango maduro','La Abundancia',5000,'3 unidades','fruver','mango',1],
 ['Papaya','El Comercial',4500,'1 unidad','fruver','melon',1],['Piña','El Comercial',4000,'1 unidad','fruver','pineapple',0],['Manzanas','El Comercial',6000,'4 unidades','fruver','red_apple',0],
 ['Peras','El Comercial',5000,'3 unidades','fruver','pear',0],['Brócoli','La Abundancia',3500,'1 unidad','fruver','broccoli',1],['Calabacín','La Abundancia',2500,'2 unidades','fruver','cucumber',1],
 ['Tomate','La Abundancia',3000,'1 libra','fruver','tomato',1],['Zanahoria','La Abundancia',2000,'1 libra','fruver','carrot',1],['Espinaca','El Comercial',3000,'1 atado','fruver','leafy_green',0],
 ['Aguacate','El Comercial',5000,'2 unidades','fruver','avocado',0],['Lechuga y pepino','La Abundancia',4000,'surtido','fruver','green_salad',0],['Ahuyama','El Comercial',3000,'1 trozo','fruver','roasted_sweet_potato',0],
 ['Moras','El Comercial',5000,'1 libra','fruver','blueberries',0],
 ['Yogur griego Vita Latti 1 kg','D1',15000,'1','demas','bowl_with_spoon',1],['Arequipe sin azúcar Natri','D1',7990,'1','demas','honey_pot',0],['Gelatina Line Kedeli','D1',1750,'2 sobres','demas','jar',0],
 ['Atún en agua Carlo Forte','D1',6500,'1 lata','demas','canned_food',0],['Crema de maní Nuthos','D1',5850,'1','demas','peanuts',0],['Snack gelatina light Natri','D1',2990,'1','demas','jar',0],
 ['Palitos de queso Lara','Ara',6200,'paquete','demas','cheese_wedge',0],['Syrup sin azúcar','Ara',8500,'1','demas','honey_pot',0],
];
const INICIAL = [['Endulzante Azana gotero 60 ml','Ara · Carulla',17200,'droplet'],['Cocoa Casa Real','D1',6500,'chocolate_bar'],['Gelatina sin sabor Kedeli','D1',2400,'jar'],['Esencia de vainilla','D1',4000,'jar'],['Canela en polvo','D1',3000,'herb'],['Chía','D1',6000,'seedling'],['Maíz pira','D1',3500,'popcorn'],['Especias (paprika, ajo, cebolla)','D1',8000,'salt']];
const HIST = [['Septiembre',127400],['Octubre',131200],['Noviembre',124800]];
const TIENDAS = ['La Abundancia','El Comercial','D1','Ara','Supermercado'];

/* ---------- Suplementos (por fuera del presupuesto) ---------- */
const SUPLE = [
 {n:'Picolinato de cromo',m:'Healthy Chromium Picolinate',caps:100,dia:1,abierto:'2026-11-20',precio:36860,tienda:'Mis Vitaminas',hora:'07:30',cuando:'En la mañana con la primera comida',nota:'Prueba de 4 semanas: te pregunto cómo van los antojos de dulce de la tarde.'},
 {n:'Glucomanano',m:'Natural Balance',caps:90,dia:2,abierto:'2026-11-25',precio:54288,tienda:'iHerb',hora:'18:30',cuando:'30–60 min antes de la cena con un vaso grande de agua (250 ml)',nota:'Nunca justo antes de acostarte. 4 horas antes de los medicamentos de la noche.'},
 {n:'Magnesio glicinato',m:'Marca a tu elección',caps:60,dia:1,abierto:'2026-11-10',precio:0,tienda:'',hora:'21:30',cuando:'En la noche, antes de dormir',nota:'Separado mínimo 2 horas de la fibra. Sin pasar de 350 mg de magnesio elemental al día.'},
];

/* ---------- Catálogo de productos para antojos y snacks ---------- */
const PROD = [
 ['dul','Arequipe sin azúcar Natri 250 g','D1','71 kcal por 2 cucharadas · $7.990','honey_pot'],['dul','Arequipe sin azúcar Bem 250 g','Ara','61 kcal por 30 g','honey_pot'],
 ['dul','Mermelada sin azúcar Natri 220 g','D1','25–35 kcal por cucharada · $5.900 · con maltitol','jar'],['dul','Syrup tipo maple sin azúcar','Ara','menos de 15 kcal por porción','honey_pot'],
 ['dul','Salsas Mrs. Taste cero','Éxito','dulce de leche, chocolate, fresa, caramelo','honey_pot'],['dul','Crema de maní Nuthos 227 g','D1','$5.850 · 1 cucharadita da mucha saciedad','peanuts'],
 ['dul','Azana gotero 60 ml','Ara · Carulla · OXXO','$17.200 · alulosa y monk fruit, rinde muchísimo','droplet'],['dul','Stevia o sucralosa Natri','D1','mejor la líquida','droplet'],
 ['dul','Wafer sin azúcar Bridge x6','D1','','moon_cake'],['dul','Tortas individuales Natri x3','D1','unas 167 kcal cada una','cupcake'],['dul','Galletas Gullón Zero','Éxito · Carulla','','cookie'],
 ['dul','Tostadas de maíz inflado Natri','D1','25–35 kcal cada una','moon_cake'],['dul','Galletas de arroz con quinua Bem','Ara','25–35 kcal cada una','moon_cake'],
 ['dul','Snack gelatina light Natri 110 g','D1','$2.990 · maracuyá, frambuesa, lychee','custard'],['dul','Gelatina Line Kedeli 12 g','D1','$1.750 · sin azúcar','jar'],
 ['dul','Flan sin azúcar Diety','Supermercado','40–50 kcal el vasito','custard'],['dul','Helado Popsy Línea Vital o Nice Cream','Supermercado','70–110 kcal','ice_cream'],
 ['dul','Paletas de agua Cremato','Ara','limón o fresa','shaved_ice'],['dul','Chocolatinas Jet Lyne sin azúcar','Locatel','','chocolate_bar'],
 ['dul','Chocolate 70 % Cordillera o Montblanc','Ara · Supermercado','','chocolate_bar'],['dul','Gomitas Trululu sin azúcar','Farmatodo · Éxito','con maltitol: con moderación','candy'],
 ['dul','Yogur griego Vita Latti','D1','natural, sin azúcar añadida','bowl_with_spoon'],['dul','Bebida de almendras Almendri','D1','sin azúcar, 1 litro','beverage_box'],
 ['dul','Cacao 100 % Lok · cocoa Casa Real','D1','','chocolate_bar'],['dul','Hatsu Soda y Coca-Cola Zero','Supermercado','0 kcal','cup_with_straw'],
 ['sal','Jamón de pechuga de pavo Pietrán','Supermercado','20–30 kcal la tajada','bacon'],['sal','Palitos de cangrejo','D1 · Ara','80 kcal por 4 barritas','fried_shrimp'],
 ['sal','Huevos de codorniz','D1 · Ara','45 kcal por 3','egg'],['sal','Barras de mozzarella Latti','D1','60–80 kcal por barra','cheese_wedge'],
 ['sal','Palitos de queso Lara','Ara','62 kcal cada uno','cheese_wedge'],['sal','Babybel Light','Supermercado','42 kcal cada uno','cheese_wedge'],
 ['sal','Pepinillos en salmuera','D1 · Ara','5–10 kcal por 5','cucumber'],['sal','Aceitunas','D1 · Ara','25 kcal por 5','olive'],
 ['sal','Tomates cherry','D1 · Ara','27 kcal por taza','tomato'],['sal','Zanahorias baby','D1 · Ara','','carrot'],
 ['sal','Queso crema Slight Colanta','Supermercado','41 % menos calorías','butter'],['sal','Saltín Noel integral','Supermercado','102 kcal por 8 galletas','moon_cake'],
 ['sal','Garbanzos tostados Natri','D1','','falafel'],['sal','Pistachos o almendras Tote','Ara','en puñado pequeño','peanuts'],
 ['sal','Maíz pira Bary','D1 · Ara','menos de 100 kcal por 3 tazas','popcorn'],['sal','Láminas de maíz Salmas','D1','70 kcal por 3','moon_cake'],
 ['sal','Mostaza, soya baja en sodio y Tajín','D1 · Ara','casi 0 kcal','hot_pepper'],
];

/* ---------- Respuestas de muestra de Pipa (en la app real responde Gemini) ---------- */
const NOTIS = ['¡No olvides tu meta, bonita! Cada vasito de agua cuenta ♡','Imagínate en tu mejor versión: ya está muy cerquita.','¿Ya tomaste agüita? Vas muy bien.','Hoy toca entreno. ¡Vas a salir sintiéndote divina!','Un extra no daña nada: mañana sigues normal ♡','¡Eso! Ya casi llegas a tu proteína de hoy.'];

return {I,CATS,NO,POCO,UT,R:RAW,GROUPS,FILT,MOM,CALLE,ACT,DIAS,SEMANA,PROTE,PRESU,COMPRAS,INICIAL,HIST,TIENDAS,SUPLE,PROD,NOTIS};
})();
