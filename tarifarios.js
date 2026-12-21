/* Tarifarios SATADTyA, octubre al 5 de diciembre de 2026.
   Formato: "# Grupo" abre una sección; "Nombre|precio" o "Nombre|mujer|hombre|niño" (vacío = no existe).
   Para actualizar precios alcanza con cambiar los números de este archivo. */
const TARIFARIOS=[
{id:"arreglos",nombre:"Arreglos",nota:"Precio por descoser y arreglar. No incluye insumos.",txt:`
# Ruedos
Ruedo pantalón (jeans, deportivo o de vestir)|8534
Ruedo pantalón de vestir a mano, con plancha|12890
Ruedo de pollera (con plancha)|13879
Ruedo remera o vestido (con plancha)|9642
Ruedo de falda o pollera campana desde 90°|10380
Doble campana desde|18147
# Cierres
Cambio de cierre de pantalón o pollera|9627
Cambio de cierre en campera deportiva|13879
Cambio de cierre en campera con tapa o vista|14957
Cambio de cierre en campera con tapa, botón o broche hasta 60 cm|17098
Cambio de cierre en campera de cuero empavonado|46584
Cambio de cierre en mochilas|17630
# Achicar y agrandar
Achicar o agrandar cintura (dobles costuras o pespuntes)|15518
Achicar o agrandar camisa o vestido|20612
Achicar o agrandar campera sin material, desde|16198
Achicar o agrandar campera con forro, desde|20612
Achicar o agrandar pantalón (tipo deportivo)|14957
Agrandar pantalón (jeans o de vestir)|21705
Achupinar de cintura a puño (jeans o de vestir)|19874
Desde cintura a cadera|13274
Desde cintura a rodilla|14677
Desde rodilla a puño|12831
Achicar o entallar remera (un talle)|5537
Achicar o entallar camisa completa|13259
Alargar tiro de pantalón|11694
Quitar mangas y hacer terminación como chaleco|7028
# Cambios y colocaciones
Cambio de bolsillo (cada uno, delantero de pantalón)|9302
Cambio de bolsillo plaque (cada uno)|4622
Dar vuelta cuello (descoser, planchar, reemplazar o zurcir una parte)|13879
Cambio o colocación de puños en buzo o campera|7058
Cambio de forro en campera, desde|24673
Cambio de cuello de campera, desde|12654
Cambio de forro en saco o tapado, desde|33119
Colocación de botón a mano|1289
Colocación de broches sin broche|2362
Colocación de logos o insignias|1011
Colocación de parches pequeños (sin descoser), desde|5862
Colocación de parches, desde|11738
Colocación de pitucones o parches con plancha (por unidad)|4592
Colocación de elástico en cintura|9834
Ojales a máquina|1076
# Por hora y por metro
Hora modista (atención personalizada, asesoramiento y moldería)|16729
Hora de corte (prendas exclusivas o más de una tela)|23861
Metro lineal, precio por hora (cierres, vivos, abrojos, argollas, volados)|4259
Metro lineal en sábanas, cortinas o manteles (sin hilos)|3957
Metro lineal una sola tela, por hora con hilos (solo recta)|4259
Roulotte por metro|5773
# Reparaciones
Repasar costuras, desde|6777
Zurcidos y repaso de costura pequeños, desde|1011
`},
{id:"produccion",nombre:"Producción",variantes:["Mujer","Hombre","Niño"],nota:"Mínimo 30 prendas para considerarse producción; por menos prendas se cobra un 10 % más. Recortes por par (canesú, costadillo o bajomanga): sumar un 10 %.",txt:`
# Remeras
Musculosa|1740|2498|2473
Remera tipo pupera|1918|1782|1979
Manga corta|1979|2866|2571
Manga ¾|2702|3049|3090
Manga larga|3028|3235|2776
Chomba|3708|3888|3355
Polera|3017|3235|3121
Recortes por unidad|426||
# Camisas
Sin mangas|5722|6988|6290
Mangas cortas|5508|6988|6799
Mangas ¾|6278|6988|7325
Manga larga|7200|8006|8578
# Faldas y pantalones
Pollera corta|6084||4288
Pollera larga|7154||5206
Vestido corto tela plana|8629||10100
Vestido largo tela plana|9712||7275
Vestido corto tela punto|6904||5173
Vestido largo tela punto|7760||5819
Calza básica|2514|2842|3307
Calza con recortes|3762|3191|3107
Calza con cierre|4063|4063|4437
Jogging básico (elástico en cintura, con puños, sin bolsillos)|3090|3090|2512
Jogging básico con bolsillos|3803|4520|2706
Pantalón con precintos y cintura forrada|9392|10480|7514
Bermuda con elástico en cintura|3230|3450|2514
Bermuda (cintura, pasacinto, bolsillo, parche)|6697|6697|3352
Short de baño||3891|2060
Mameluco para nieve|22893|22070|16279
Recortes por unidad|451||
# Abrigos
Buzo básico con cintura y puños de la misma tela, cuello de ribb|4065|4065|3820
Buzo con ½ cierre|4899|4899|4739
Buzo ½ cierre con bolsillos con cierre|7627|7627|5339
Buzo con bolsillo canguro|4996|4996|4864
Buzo con capucha pegada|5717|5717|5238
Buzo con capucha suelta|5166|5166|5462
Buzo mangas ranglán|7290|7290|6879
Buzo con vista interna y tapacostura|8012|8012|7691
Buzo con cierre, corte en espalda y delantera con tapacostura|7591|7591|7542
Buzo egresados con vivos y corte en espalda y delantero|11139|11139|10704
Campera sin forrar, sin capucha|8096|8096|7020
Campera con forro sin capucha|8635|8635|8090
Campera sin forrar con capucha|9652|9652|9106
Campera con forro con capucha|10674|10674|9962
Campera de jean|12742|12742|10192
Campera ecocuero|14723|14723|13186
Chaleco básico (polar, frisa) sin bolsillos|4065|4576|4123
Chaleco básico con bolsillos|4899|6104|5185
Chaleco forrado, 2 bolsillos|7627|6552|5569
Chaleco con capucha y bolsillo con cierre|4996|7929|6747
Chaleco de jean|5717|11079|8863
# Pijamas
Saco tipo japonés con vivos|3752|7197|6064
Conjunto pijama simple, largo, tela plana|7197|8136|7208
Conjunto pijama simple, corto, tela plana|5398|6107|5008
Conjunto pijama simple, largo, tela punto|6260|7076|6269
Conjunto pijama simple, corto, tela punto|4692|5311|4701
Pantalón pijama con bolsillos|2364|2819|2364
Pijama entero con capucha|18538|17916|18540
Camisón punto|3690||2953
Camisón plano|4428||3539
# Ropa interior
Bombacha (vedetina, culote simple)|1870||1870
Bombacha forrada tipo malla|2122||2122
Bikini simple (conjunto)|4891||4891
Trinkini / tankini|4932||
Malla entera|5866||4695
Top simple (lycra o similar)|2777||2340
Bóxer|801|1041|866
Calzoncillo||1341|1873
Calzoncillo largo||1999|1873
Salida de baño (tipo bata)|5738|6325|4669
Corpiño deportivo con tapacostura|3637||3262
Corpiño básico triángulo con tiras|3694||3698
Corpiño doble para amamantar|5406||
Corpiño pos quirúrgico|7498||
Corpiño con aro y gancho|5310||
Bralette|4179||
Body básico|7334||
# Niños
Musculosa|2737
Musculosa con volados|3827
Remera manga corta|2629
Remera manga larga|3615
Remera con tira de limpieza|3013
Chomba|3719
Polera|3615
Pollera tableada|7043
Camisa básica|5007
Camisa manga larga|7159
Buzo básico con cierre|3822
Buzo canguro con cierre|4864
Buzo canguro con cierre y capucha|5462
Campera sin forrar sin capucha|7658
Campera sin forrar con capucha|8190
Campera ecocuero|13213
Chaleco de vestir forrado con dos bolsillos|11106
Chaleco básico forrado|12019
Campera rompeviento forrada con dos bolsillos|16382
Jogging básico|2518
Pantalón acetato (bolsillos y elástico en cintura)|6032
Jean básico con bolsillos y presillas|10923
Bandana|1078
Babero|1634
Calzoncillo|2143
Bombacha|2005
Bata de toalla|4371
Guardapolvo blanco básico|7165
Pechera básica con cinta al bies|5237
Bolsa de jardín|2191
Tutú|3295
Recortes por unidad (canesú, bolsillo, agregados)|451
# Bebés
Batitas|1930
Remera|2315
Ranitas|2787
Pantalón|2861
Enterito de jean|3435
Osito|6409
Vestido plano|6334
Vestido punto|5506
Bandanas bebés|1038
Bombachudo (sostiene el pañal)|1102
Body sin manga|2232
Body con mangas|2323
Bata bebé|6322
Toallón con vivo y recorte diagonal|2647
Sabanita (juego)|1983
Disfraz económico|15925
Tipis|7237
Buzo|3820
Campera|7641
Picot, el metro|1448
Muñecos por hora|3774
# Colocación en prendas
Cierre campera (con otro cierre interno)|1745
Cierre mediopolo|1251
Cierre cremallera|1251
Cierre desmontable|1753
Cierre invisible|2525
Colocación de broches (no incluye broches)|507
Bolsillo plaqué simple o parche|839
Bolsillo plaqué con ribete|1143
Bolsillo plaqué con ribete y ojal|1174
Bolsillo plaqué con tapa|1033
Bolsillo ojal básico|2437
Bolsillo ojal con terminales|2316
Bolsillo ojal clásico con cierre|2906
Vista camisa|848
Cuello camisa|1526
Puño camisa, cada uno|635
# Adicionales
Bolsillo ojal clásico con botón (el par)|2498
Bolsillo ojal con tapa (el par)|2673
Bolsillo escondido (el par)|1906
Bolsillo monedero (el par)|1670
Bolsillo jean (el par)|2327
Vivos en bolsillos o cierres (el par)|603
# Atraque, prolijado y etiquetas
Atraque|203
Prendas prolijadas y revisadas, por hora|4077
Etiquetas a mano (máximo 2 puntadas)|138
Etiquetas a máquina|67
Etiquetas (marca, falletina, talles)|36
# Ropa de trabajo
Pechera básica|5253
Pechera con bolsillo|6076
Pechera con bolsillo y canesú|6495
Barbijo en tela|1539
Barbijo descartable|449
Botas para cirugía en tela|2936
Botas para cirugía descartables|521
Cofia en tela|3277
Cofia descartable|628
Camisolín en tela|4667
Camisolín descartable|941
Camisolín descartable por mil unidades (precio por unidad)|659
Bata para cirugía|6885
Bata descartable|2122
Bata para cirugía por mil unidades (precio por unidad)|1539
Mameluco descartable|2629
Ambo descartable por mil unidades|2122
Ambo cirugía en tela|14036
Bombacha de campo tres tablas|14889
Pantalón cargo básico, bolsillo plaqué|10923
Pantalón cargo básico, bolsillo ojal|12908
Pantalón básico con tiras refractarias|10923
Gorro chef básico|2141
Gorro con visera y abrojo|5469
Chaqueta tipo chef|4450
Camisa de trabajo|4373
Camisa de trabajo manga larga|4899
Mameluco simple, desde|15088
Mameluco simple forrado, desde|18858
# Adicionales de pantalón
Bolsillo plaqué, cada uno|208
Pinza (el par)|208
Pasacinto, cada uno|106
Cuña entrepierna|149
Sobrecosido trasero hasta cadera|149
Botón a mano|106
Ojal (el par)|75
Cartera|218
Sobrecosido entrepierna interior|149
Bolsillo con vivos (el par)|360
Canesú en espalda con tablón|279
Canesú forrado en espalda (doble)|452
# Blanco y mantelería
Servilletas o pañuelos 40x40, por 100 unidades|51492
Delantal de cocina corto|2449
Delantal con volados|2944
Delantal con tiras|3448
Delantal tipo pechera con tiras cruzadas|4783
Delantal tipo carnicero|3968
Manteles, toallas, cortinas y sábanas por metro lineal (telas planas)|974
Manteles, toallas, cortinas y sábanas por metro lineal (telas sedosas)|1789
Mantel redondo por metro lineal|1789
Almohadones con vivos y cierres|2974
Almohadones comunes cuadrados cruzados|2038
Sábanas dos plazas, juego con funda y elástico|8567
Sábanas una plaza, juego con funda y elástico|5713
Metro lineal con hilo, recta|974
# Marroquinería (mínimo 10 unidades por modelo)
Cartera tipo bolsa|6043
Cartera simple|8218
Cartera con tapa|10417
Cartera doble pestaña|10679
Sobre|7098
Bolso|8233
Bolso tipo maternal|11954
Bolso matero|5165
Set matero|2833
Neceser triple|3309
Cartuchera|3309
Estuche|2737
Delantal tipo carnicero (cuero)|10173
Billetera simple|4936
Riñonera|5481
Mochila chica|8212
Mochila jardín neopreno|4105
Mochila grande|10417
Botinero|3338
Cinto ecocuero|2122
Cinto cuero|3968
Cinto niños|1592
Tobilleras con peso|4783
Camitas para perros (70 x 50 cm)|8051
# Hora de taller y de cortador
Hora taller, medio oficial|3478
Hora taller, oficial|3657
Hora taller, oficial calificado múltiple|3881
Hora taller, auxiliar de mesa|3296
Hora cortador, a máquina o mano|2974
Hora cortador, de prendas a medida|3219
Hora cortador, muestras y uniformes|2974
Hora cortador, auxiliar|2415
`},
{id:"altacostura",nombre:"Alta costura",nota:"Según complejidad o agregado de diseño, sumar entre $41.895 y $83.638 en vestidos, tops, monos y bodys. Para bordado, creolina y apliques usar la hora de bordado.",txt:`
# Adulto
Pollera plato 2 capas|184793
Pollera plato corta 2 capas|159653
Por capa agregada|15242
Pollera evasé, sirena, acampanada|228078
Pollera con drapeado|291540
Agregado de diseño|63463
Vestido de novia simple|304011
Vestido de novia (con corset forrado y pollera de dos capas)|418051
Vestido de fiesta corto, elastano|198565
Vestido de fiesta largo, con elastano|291679
Vestido de fiesta corto, telas planas|303874
Vestido de fiesta largo, telas planas|361931
Top de fiesta simple|63463
Top de fiesta con drapeado|126925
Pantalón fiesta, desde|126925
Monos simples|152283
Pollera plato (simple)|96026
Top crop|63463
Corset básico (jeans, ecocuero, telas rústicas)|63463
Corset transparente de encaje|126925
Corsetería 3 o 4 capas de fiesta (razo nupcial, crep)|126925
Bodys|152283
# Adicionales
Apliques|15242
Cierre invisible|15242
Forrado de tazas|15242
Forrado de botones|15242
Tul o cola, por metro lineal|15242
Rulote, presillas, por metro lineal|15242
Armado de presillas de corset|15242
# Sastrería
Blazer básico sin forro|123383
Blazer básico con forro|228078
Blazer oversize sin forro|228078
Blazer oversize con forro|372185
Saco corto|304011
Saco largo con forro|372185
Pantalón|92646
Pollera cruzada (forrada)|152283
# Niñas, vestidos de fiesta
Vestido simple tipo solero|63463
Vestido con corte en canesú y pollera forrada|95056
Vestido con corte en canesú y pollera con vuelos|142308
Pañuelos, por metro|11917
Agregado por capa|15242
Canesú con bordado o detalles|76350
Pollera con dificultades|63463
Túnica de comunión, corte canesú con tabla|95056
Vestido de comunión con corte y detalle|142308
Mono de fiesta nena, elastano, más complejidad|11917
# Horas
Hora modista (prueba de la ropa confeccionada)|25773
Hora de corte|25773
Hora de drapeado|63463
Hora de bordado a mano simple|63463
Hora de bordado a mano con piedras|67897
Vuelos caracol, por metro|11917
Metro lineal|11917
Metro lineal a mano|25773
`},
{id:"modista",nombre:"Modista",nota:"Agregado de volados: sumar 20 a 25 %. Recortes, pinzas, alforzas: sumar 10 a 15 %. Bolsillos y tablas: sumar 15 a 20 %.",txt:`
# Horas
Hora modista|16729
Hora bordado relleno|33502
Hora bordado en piedras|66966
# Hogar
Almohadón común cruzado sin cierre|6982
Almohadón común cruzado con cierre o abrojo|11765
Almohadón común con vivos (para dar altura y forma)|14000
Gacebos|57267
Loneta de silla plegable, respaldo con abrojo|2388
Loneta de silla plegable, asiento reforzado|3340
# Abrigos
Buzo sin capucha, hombre o mujer|20987
Buzo con capucha, hombre o mujer|23286
Campera de algodón sin capucha|25674
Campera de algodón con capucha|28200
Campera de jean|39538
Campera con forro fino|36664
Campera tres capas|51343
Campera ecocuero|50796
Chaleco inflable tres capas|41076
Chaleco tipo sastrero|24695
Chaleco jean|34378
Mameluco para nieve, desde|108869
Camperas para nieve, desde|84609
Pantalón para nieve, desde|50296
# Pantalones y faldas
Calza básica|22220
Calza biker|15722
Pantalón hombre|25098
Pantalón mujer|18315
Pantalón cargo|31934
Pantalón ambo médico|16348
Pantalón jogging|16763
Bermuda|14000
Bermuda tipo cargo|25548
Short jean|19484
Falda o pollera recta sin forro|17091
Falda o pollera plato|22426
Falda o pollera con tablas|28304
# Remeras, camisas y tops
Camisa hombre|28304
Camisa mujer|25621
Chaqueta de ambo médico|21039
Chomba|23487
Musculosa|16763
Musculosa tela plana|19278
Remera manga corta|17303
Remera manga larga|18688
Cuello (polar)|6417
# Vestidos y monos
Jardinero básico|33108
Mameluco (4 bolsillos y cierre)|45919
Mono sin mangas|33532
Mono con mangas cortas|34072
Mono con mangas largas sin puños|35456
Mono con mangas largas con puños|29408
Solera, desde|24909
Vestido básico largo (algodón, cuello redondo, manga corta)|26170
Vestido básico corto (algodón, cuello redondo, manga corta)|23636
Vestido telas razadas, desde|34611
# Sacos
Saco tipo blazer|69943
Sacón de paño tipo sastre|188957
# Tutú, disfraces y delantales
Tutú simple (4 a 6 años)|15363
Tutú simple (8 a 10 años)|19207
Tutú simple|23503
Disfraz de niños 2 piezas, desde|30981
Disfraz de adulto 2 piezas, desde|45913
Delantal de cocina, desde|15199
Pechera básica (con cinta al bies)|10638
Pechera con bolsillo|13686
Pechera con bolsillo y canesú|16723
Guardapolvo blanco clásico|31240
# Ropa típica y de danza
Folklore, bombacha gaucho (hasta 4 tablas)|36929
Agregado de tabla (por tabla)|9878
Folklore, blusa simple (cuello en punta, redondo o mao)|30100
Folklore, blusa manga globo|36768
Folklore, pollera plato|45579
Folklore, pollera plato con volado|54880
Folklore, pollera doble plato|67501
Folklore, pollera doble plato con volado|87806
Folklore, enagua|32928
Folklore, chaleco|24695
Folklore, chaquetilla|28537
Danza española, pollera plato bolado circular (cintura con cierre)|65853
Danza española, blusa con mangas con bolados circular|39516
Danza española, mangas circulares para prendas hechas (el par)|9878
Danza española, pañuelos o pañoletas por metro lineal|4171
# Mallas de patín, gimnasia y aerodance
Malla patín, desde (sin bordados ni recortes)|37995
Malla tipo cartsuit corto (manga corta, hasta rodilla), desde|32928
Malla tipo cartsuit largo (manga corta, hasta tobillos), desde|38418
# Accesorios
Gorro chef|5376
Cofia|10173
Gorro visera|16970
Gorro piluso|13571
Guantes|19090
Corbatines|3340
Corbatas|6681
# Bordados y sublimado
Bordado mínimo (por ejemplo, un nombre)|3500
Bordado por unidad, las mil puntadas|1500
Bajada de plancha, desde|3540
`},
{id:"bebe",nombre:"Modista bebé",nota:"No incluye insumos ni corte. Adicionales (recortes, vivos, broches, avíos): $3.000 la hora. Si se hace moldería, sumar hasta un 50 %.",txt:`
# Prendas de bebé
Baberos|2392
Babitas|2953
Bandanas|2569
Batitas|8564
Bodys sin mangas|10675
Bodys con mangas|12447
Bombachudo (sostiene el pañal)|3913
Buzo básico|8874
Buzo con capucha|11015
Buzo canguro|9922
Calza básica|5330
Campera sin forro, sin capucha|13879
Campera sin forro, con capucha|16537
Campera con forro, sin capucha|18693
Campera con forro, con capucha|21365
Chombas|11783
Enterito tipo jardinero|10661
Enteritos largos|13879
Gorros|1119
Juego de toallón (con vivos y recorte diagonal)|17202
Juego de sábanas|18147
Mitones|3248
Pantalón|9081
Pijama enterito|13879
Ranita|10144
Remera manga corta|5345
Remera manga larga|5877
Shorts|4503
Tapaditos|14426
Vestido básico|8328
Metro lineal (mantas, cambiador), por hora de costura|4018
`},
{id:"lenceria",nombre:"Modista lencería",nota:"",txt:`
# Lencería
Bata de baño o polar|21981
Bata de raso (con puntilla)|36101
Vedetinas|5983
Body común|13462
Bombacha cola-less|5871
Bombacha común|6411
Bombacha con recortes|6844
Bombacha malla|13587
Bóxer|11783
Camisón básico manga corta (con canesú)|27779
Camisón básico manga larga (con canesú)|31934
Camisolín básico|17584
Calzoncillo|6411
Calzoncillo largo|12815
Corpiño deportivo tipo top (con tapacostura)|13349
Corpiño con aro|10147
Corpiño con recortes|9079
Corpiño triángulo|7256
Corpiño taza soft triángulo|11474
Corpiño taza y aro|15915
Bralette|9467
Bustier|24815
Corpiño de malla|18068
Malla bebé (nena)|9079
Malla enteriza (del talle 2 al 8 de nena)|13462
Malla enteriza adulto|17565
Tankini|30328
Pijama básico 2 piezas (cuello redondo, pantalón largo)|34171
Pijama básico 2 piezas (cuello redondo, pantalón corto)|30430
Shorts lencero|13454
Shorts de baño (hombre)|13454
Short común|10761
`},
{id:"ninos",nombre:"Modista niños",nota:"Agregado de volados, bolsillos, tablas y similares: sumar entre 15 y 20 %.",txt:`
# Niños
Musculosa|6959
Musculosa con volados|11873
Remera manga corta|8158
Remera manga larga|11213
Remera con tira de limpieza|9342
Chomba|11536
Polera|11213
Pollera tableada|18206
Camisa básica|15539
Camisa manga larga|22213
Buzo básico con cierre|11864
Buzo canguro con cierre|15086
Buzo canguro con cierre y capucha|16949
Campera sin forrar, sin capucha|23756
Campera sin forrar, con capucha|25415
Campera de jeans|29894
Campera tres capas|42955
Campera ecocuero|38385
Chaleco de vestir forrado con dos bolsillos|21534
Campera rompeviento forrada con dos bolsillos|31765
Jogging básico|7803
Pantalón acetato (bolsillos y elástico en cintura)|12202
Jean básico con bolsillos y presillas|22104
Bermuda|7594
Short de baño|6726
Short con pretina|6048
Short|5380
Bandana|3347
Calzoncillo|4577
Bóxer|2237
Bombacha|4667
Bata de toalla|10169
Guardapolvo blanco básico|22225
Pechera básica con cinta al bies|10154
Bolsa de jardín|6802
Tutú, desde|15363
`}
];
