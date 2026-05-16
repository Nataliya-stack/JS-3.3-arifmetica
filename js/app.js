function calculate() {
            const INPUT = document.getElementById('num1').value;
            
            const NUM = parseInt(INPUT);

            if (isNaN(NUM)) {
                alert("Error! Introduzca un numero entero.");
                return;
            }

            const DOBLE = NUM * 2;
            const TRIPLE = NUM * 3;

            document.getElementById('doubleResult').innerHTML = 
                `El doble numero ${NUM} es <span style="color: green;">${DOBLE}</span>`;
            
            document.getElementById('tripleResult').innerHTML = 
                `El triple ${NUM} es <span style="color: green;">${TRIPLE}</span>`;
        }






































//function calculate() {
            // Получаем значения из полей
            //const g1 = document.getElementById('num1').value;
            //const g2 = document.getElementById('num2').value;
            //const g3 = document.getElementById('num3').value;

            // Преобразуем в числа (используем parseFloat для точности)
            //const n1 = parseFloat(g1);
            //const n2 = parseFloat(g2);
            //const n3 = parseFloat(g3);

            // Проверка на заполнение всех полей
            //if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
                //document.getElementById('result').innerText = "Пожалуйста, введите все три оценки.";
                //return;
            //}

            // Считаем среднее
            //const average = (n1 + n2 + n3) / 3;

            // Выводим результат с использованием innerHTML, чтобы подсветить значения
            //document.getElementById('resultEj2').innerHTML = 
                //`El promedio de <span class="score-val">${n1}</span>, ` +
                //`<span class="score-val">${n2}</span> и <span class="score-val">${n3}</span> ` +
                //`es <span style="color: blue;">${average.toFixed(2)}</span>`;
        //}

//function calculate() {
            //let n1 = parseInt(document.getElementById('num1').value);
            //let n2 = parseInt(document.getElementById('num2').value);
            //let n3 = parseInt(document.getElementById('num3').value);

            //let sum = n1 + n2 + n3;
            //let diff = n1 - n2 - n3;
            //let prod = n1 * n2 * n3;
            //let quot = (n2 !==0 && n3 !== 0) ? (n1 / n2 / n3).toFixed(2) : "Ошибка (деление на 0)";

            // 3. Выводим результаты в соответствующие абзацы
            //document.getElementById('sum').innerHTML = `La suma de <span style="color: blue;">${n1}</span> + <span style="color: blue;">${n2}</span> + <span style="color: blue;">${n3}</span> es <span style="color: blue;">${sum}</span>`;
            //document.getElementById('diff').innerHTML = `La resta de <span style="color: blue;">${n1}</span> + <span style="color: blue;">${n2}</span> + <span style="color: blue;">${n3}</span> es <span style="color: blue;">${diff}</span>`;
            //document.getElementById('prod').innerHTML = `La multiplicación de <span style="color: blue;">${n1}</span> + <span style="color: blue;">${n2}</span> + <span style="color: blue;">${n3}</span> es <span style="color: blue;">${prod}</span>`; 
            //document.getElementById('quot').innerHTML = `La división de <span style="color: blue;">${n1}</span> + <span style="color: blue;">${n2}</span> + <span style="color: blue;">${n3}</span> es <span style="color: blue;">${quot}</span>`;
        //}
    
   