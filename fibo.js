const	readline = require('readline');


function	generarFibonacci(cantidad, inicio1 = 2, inicio2 = 2)
{
	const	fibo = [inicio1, inicio2];
	for (let i = 2; i < cantidad; i++)
	{
		fibo.push(fibo[i - 1] + fibo[i - 2]);
	}
	return (fibo);
}


const	rl = readline.createInterface(
{
	input: process.stdin,
	output: process.stdout
});


rl.question('¿Desde qué posición quieres empezar? ', (respuesta1) =>
{
	const	posicionInicial = parseInt(respuesta1);

	if (isNaN(posicionInicial) || posicionInicial < 0)
	{
		console.log('Por favor, ingresa una posición válida mayor o igual a 0.');
		rl.close();
		return ;
	}

	rl.question('¿Cuántos números quieres ver desde esa posición? ', (respuesta2) =>
	{
		const	cantidad = parseInt(respuesta2);

		if (isNaN(cantidad) || cantidad <= 0)
		{
			console.log('Por favor, ingresa un número válido mayor que 0.');
			rl.close();
			return;
		}

		const	cantidadNecesaria = posicionInicial + cantidad + 1;
		const	FiboSec = generarFibonacci(cantidadNecesaria);
		const	seccionMostrada = FiboSec.slice(posicionInicial, cantidadNecesaria);

		console.log(`\nSecuencia de Fibonacci (mostrando ${seccionMostrada.length} números desde posición ${posicionInicial}):`);
		seccionMostrada.forEach((num, index) =>
		{
			console.log(`Posición ${posicionInicial + index}: ${num}`);
		});

		rl.close();
	});
});
