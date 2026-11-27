/* Batería de enunciados para el analizador. Se pega en la consola de la página (o se corre con el navegador)
   y devuelve los que fallan. Cada caso: texto, tipo esperado (trozo del título) y trozos que deben aparecer
   en «Datos con su signo» y en la solución. */
const CASOS=[
 // ---- 1D básicos y unidades
 {t:'Un vagón de 24 000 kg se mueve a 4.0 m/s hacia la derecha y choca con otro de 16 000 kg que va a 2.0 m/s hacia la izquierda. Quedan acoplados.',tipo:'1D',datos:['+4 m/s','−2 m/s'],sol:['1.6 m/s']},
 {t:'Un auto de 1200 kg que viaja a 72 km/h hacia el este choca con un camión de 3 t que está detenido y quedan unidos. ¿Con qué velocidad se mueven?',tipo:'1D',datos:['+20 m/s','0 m/s'],sol:['5.71']},
 {t:'Una bala de 10 g que viaja a 400 m/s se incrusta en un bloque de 2 kg en reposo. ¿Qué velocidad adquiere el conjunto?',tipo:'1D',datos:['+400 m/s','0 m/s'],sol:['1.99']},
 {t:'Un carrito de 500 g se mueve a 30 cm/s hacia la derecha y choca con otro de 250 g en reposo. Después del choque quedan pegados.',tipo:'1D',datos:['+0.3 m/s'],sol:['0.2 m/s']},
 {t:'Dos bloques de 2,5 kg y 1,5 kg se mueven en sentidos opuestos a 3 m/s y 5 m/s y quedan unidos tras el choque.',tipo:'1D',datos:['+3 m/s','−5 m/s'],sol:['0 m/s']},
 {t:'Una pelota de 0.2 kg con velocidad de -3 m/s choca con otra de 0.4 kg que tiene velocidad de 2 m/s. Quedan pegadas.',tipo:'1D',datos:['−3 m/s','+2 m/s'],sol:['0.333']},
 {t:'Un disco de 3 kg se mueve en la dirección +x a 6 m/s y choca con un disco de 1 kg que se mueve en la dirección −x a 2 m/s. El choque es perfectamente inelástico.',tipo:'1D',datos:['+6 m/s','−2 m/s'],sol:['4 m/s']},
 {t:'Una esfera de 1 kg rueda de izquierda a derecha a 4 m/s y choca elásticamente con otra de 1 kg que rueda de derecha a izquierda a 2 m/s.',tipo:'1D',datos:['+4 m/s','−2 m/s'],sol:['−2 m/s','4 m/s']},
 {t:'Un camión de 2.0 × 10^4 kg a 10 m/s hacia el este choca con un auto de 1.5×10³ kg en reposo; se mueven como un solo cuerpo.',tipo:'1D',datos:['+10 m/s','0 m/s'],sol:['9.30']},
 {t:'Un objeto de 9800 N que se mueve a 5 m/s hacia la derecha choca con otro de 4900 N en reposo y quedan unidos.',tipo:'1D',datos:['+5 m/s'],sol:['3.33']},
 // ---- 1D con dato después
 {t:'Dos deslizadores se acercan entre sí sobre un riel de aire sin fricción. El deslizador A tiene una masa de 0.50 kg y se mueve hacia la derecha a 2.0 m/s. El deslizador B tiene una masa de 0.30 kg y se mueve hacia la izquierda a 2.0 m/s. Después del choque, el deslizador B rebota hacia la derecha con una rapidez de 2.0 m/s. ¿Cuál es la velocidad final (vAf) del deslizador A?',tipo:'velocidad final',datos:['+2 m/s','−2 m/s'],sol:['−0.4 m/s','inelástico']},
 {t:'Una bola A de 2 kg a 6 m/s hacia la derecha choca de frente con una bola B de 4 kg en reposo. Después del choque A se mueve a 2 m/s hacia la izquierda. Halla la velocidad de B.',tipo:'velocidad final',datos:['+6 m/s','0 m/s'],sol:['4 m/s','elástico']},
 // ---- 1D inverso y péndulo
 {t:'Un bloque de 3 kg choca contra otro de 2 kg que estaba en reposo y quedan unidos, moviéndose juntos a 4 m/s hacia la derecha. ¿Qué velocidad tenía el primer bloque?',tipo:'1D',datos:['0 m/s'],sol:['6.666']},
 {t:'Una bala de 12.0 g se dispara contra un bloque de madera de 6.00 kg que cuelga como péndulo. La bala se incrusta y el bloque sube 2.94 cm. ¿Cuál era la velocidad de la bala?',tipo:'1D',datos:[],sol:['380']},
 // ---- 2D
 {t:'Un automóvil A de 1500 kg que viaja hacia el Este a 25.0 m/s choca en un cruce contra una camioneta B de 2500 kg que se dirige hacia el Norte a 20.0 m/s. Ambos vehículos quedan enganchados.',tipo:'2D',datos:['θ = 0°','θ = 90°'],sol:['15.6','53.1']},
 {t:'Un disco A de 0.50 kg se desliza hacia la derecha (+x) a 4.0 m/s y golpea de refilón a un disco B de 0.30 kg en reposo. Después del choque, A sale a 2.0 m/s formando 30.0° por encima del eje +x. Halla la rapidez final de B.',tipo:'2D',datos:['θ = 30°'],sol:['4.13','−23.8']},
 {t:'Una bola de 0.2 kg se mueve a 5 m/s formando 30° con el eje x y choca con otra de 0.3 kg que se mueve a 4 m/s formando 60° por debajo del eje x. Quedan pegadas.',tipo:'2D',datos:['θ = 30°','θ = −60°'],sol:['3.12']},
 {t:'Dos patinadores chocan y se abrazan. Uno de 70 kg va hacia el noreste a 3 m/s y el otro de 50 kg va hacia el norte a 4 m/s.',tipo:'2D',datos:['θ = 45°','θ = 90°'],sol:['3.157']},
 // ---- Equilibrio
 {t:'Un cuadro de 50 N cuelga de dos cuerdas que forman 30° y 45° con el techo. Calcula las tensiones.',tipo:'Equilibrio',datos:[],sol:['36.603','44.829']},
 {t:'Una viga uniforme de 4.00 m y 200 N está articulada en una pared y se sostiene con un cable a 30°. De ella cuelga una caja de 600 N en su extremo.',tipo:'Equilibrio',datos:[],sol:['1400','1212.436','100 N']},
 {t:'Una escalera de 5 m y 180 N se apoya contra una pared lisa formando 60° con el piso.',tipo:'Equilibrio',datos:[],sol:['51.962','180 N','0.289']},
 {t:'Un niño de 300 N y otro de 450 N se sientan en un sube y baja de 4 m apoyado en su centro. El primero se sienta en un extremo. ¿Dónde debe sentarse el segundo?',tipo:'Equilibrio',datos:[],sol:['1.333 m']},
 // ---- variantes difíciles
 {t:'Un bloque en reposo de 4 kg es golpeado por otro de 2 kg que se mueve a 6 m/s. Quedan unidos.',tipo:'1D',datos:['0 m/s','+6 m/s'],sol:['2 m/s']},
 {t:'Dos carritos de 3 y 2 kg se mueven a 4 y 1 m/s hacia la derecha. El primero alcanza al segundo y quedan enganchados.',tipo:'1D',datos:['+4 m/s','+1 m/s'],sol:['2.8 m/s']},
 {t:'Una bola de billar de 0.17 kg que va a 2 m/s choca elásticamente de frente con otra idéntica en reposo.',tipo:'1D',datos:['+2 m/s','0 m/s'],sol:['0 m/s','2 m/s']},
 {t:'Un carro A de 1.5 kg va a 3 m/s hacia la derecha y choca con un carro B de 1 kg en reposo. Después del choque B se mueve a 2.4 m/s. ¿Qué velocidad tiene A?',tipo:'velocidad final',datos:['+3 m/s','0 m/s'],sol:['1.4 m/s']},
 {t:'Un patinador de 80 kg que se desliza a 2 m/s atrapa a una niña de 40 kg que estaba quieta. ¿Con qué rapidez se mueven juntos?',tipo:'1D',datos:['+2 m/s','0 m/s'],sol:['1.333']},
 {t:'Una masa de 5 kg, que se mueve a 4 m/s hacia la izquierda, choca contra otra de 3 kg que se mueve a 2 m/s hacia la derecha; después del choque se mueven juntas.',tipo:'1D',datos:['−4 m/s','+2 m/s'],sol:['−1.75']},
 // ---- «respectivamente» y masas relativas
 {t:'Dos bloques de 2 kg y 3 kg se mueven hacia la izquierda y hacia la derecha, respectivamente, a 4 m/s y 1 m/s, y quedan pegados.',tipo:'1D',datos:['−4 m/s','+1 m/s'],sol:['−1 m/s']},
 {t:'Dos bloques de 2 kg y 3 kg se mueven a 4 m/s y 1 m/s hacia la derecha y hacia la izquierda respectivamente. Chocan y quedan unidos.',tipo:'1D',datos:['+4 m/s','−1 m/s'],sol:['1 m/s']},
 {t:'Dos discos de 1 kg y 2 kg se mueven a 3 m/s y 2 m/s formando 0° y 90° con el eje x, respectivamente. Chocan y quedan pegados.',tipo:'2D',datos:['θ = 0°','θ = 90°'],sol:['1.667','53.1']},
 {t:'Una bola de 2 kg que va a 6 m/s hacia la derecha choca con otra que tiene el doble de masa y está en reposo. Quedan unidas.',tipo:'1D',datos:['+6 m/s','0 m/s'],sol:['2 m/s']},
 {t:'Un carrito de 3 kg a 4 m/s choca elásticamente de frente con otro de la mitad de masa que está en reposo.',tipo:'1D',datos:['+4 m/s','0 m/s'],sol:['1.333','5.333']},
 {t:'Un bloque de 1.5 kg en reposo es golpeado por otro de triple masa que va a 2 m/s, y quedan juntos.',tipo:'1D',datos:['0 m/s','+2 m/s'],sol:['1.5 m/s']},
 {t:'Un vagón de masa m que va a 6 m/s choca con otro de masa 2m en reposo y quedan acoplados.',tipo:'1D',datos:['+6 m/s','0 m/s'],sol:['2 m/s']},
 // ---- equilibrio con números (ejercicios del libro y de la guía)
 {t:'Un objeto de peso W = 20 N cuelga en equilibrio de un sistema de tres cuerdas unidas en un punto (Punto 1). La cuerda A forma un ángulo de 30° con el techo horizontal a la izquierda, la cuerda B forma un ángulo de 45° con el techo a la derecha, y la cuerda C sostiene verticalmente al objeto. Calcule las tensiones TA, TB y TC.',tipo:'Equilibrio',datos:[],sol:['14.641','17.932','20 N']},
 {t:'Una viga uniforme de 4.00 m de longitud y peso Wv = 200 N está articulada en una pared vertical en el punto A (extremo izquierdo) y se mantiene horizontal mediante un cable unido a su extremo derecho B que forma un ángulo de 30° con la viga. De un punto situado a 3.00 m de la pared cuelga una caja de peso Wc = 600 N. Calcule la tensión T en el cable y las componentes Ax y Ay.',tipo:'Equilibrio',datos:[],sol:['1100','952.628','250']},
 {t:'Una viga uniforme de aluminio de 9.00 m de longitud pesa 300 N y descansa simétricamente en dos apoyos separados 5.00 m. Un niño que pesa 600 N parte de A y camina hacia la derecha. ¿Qué tanto después de B puede estar el niño sin que se incline la viga?',tipo:'Equilibrio',datos:[],sol:['8.25','1.25 m']},
 {t:'Dos personas cargan una tabla uniforme de 3.00 m de longitud que pesa 160 N. Si una persona aplica una fuerza hacia arriba de 60 N en un extremo, ¿en qué punto sostiene la tabla la otra persona?',tipo:'Equilibrio',datos:[],sol:['100 N','2.4 m']},
 {t:'Una tabla ligera de 2.00 m se sostiene en sus extremos. El extremo A soporta 400 N y el extremo B soporta 600 N cuando se coloca un motor sobre la tabla. ¿Cuánto pesa el motor y dónde está?',tipo:'Equilibrio',datos:[],sol:['1000 N','1.2 m']},
 {t:'Una tabla uniforme de 6 m y 200 N descansa sobre dos apoyos en sus extremos. Una caja de 400 N está a 2 m del extremo izquierdo. Calcula la fuerza de cada apoyo.',tipo:'Equilibrio',datos:[],sol:['233.333','366.667']},
];
function correr(){const fallos=[];
  for(const c of CASOS){document.getElementById('an-txt').value=c.t;analizar();const o=document.getElementById('an-out');o.querySelectorAll('details').forEach(d=>d.open=true);
    const tipo=o.querySelector('h2')?.textContent||'',txt=o.innerText.replace(/\s+/g,' '),datos=(txt.split(/DATOS CON SU SIGNO|Datos con su signo/i)[1]||'').split(/PLAN PARA|Plan para/i)[0],sol=(txt.split(/Ver la solución/)[1]||'');
    const mal=[];if(!tipo.includes(c.tipo))mal.push('tipo: '+tipo);
    c.datos.forEach(d=>{if(!datos.includes(d))mal.push('dato '+d)});c.sol.forEach(d=>{if(!sol.includes(d))mal.push('sol '+d)});
    if(mal.length)fallos.push({t:c.t.slice(0,70),mal,datos:datos.slice(0,300),sol:sol.slice(-260)})}
  return{total:CASOS.length,fallos}}

