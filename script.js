let pantalla = document.getElementById("Pantalla");
let numero = "";
let numeroGuardado = "";
let operacion = "";
let ultimoResultado = false;

const presionar = (valor) => {
  if (!isNaN(valor) || valor === ".") {
    if (ultimoResultado) {
      numero = "";
      ultimoResultado = false;
    }
    if (valor === "." && numero.includes(".")) {
      return;
    }

    numero += valor;
    pantalla.value = numero;
  }

  if (["+", "-", "*", "/"].includes(valor)) {
    if (numero !== "") {
      if (numeroGuardado !== "" && operacion !== "") {
        calcularResultado();
      } else {
        numeroGuardado = numero;
      }
    } else if (numeroGuardado === "") {
      numeroGuardado = "0";
    }

    numero = "";
    operacion = valor;
    ultimoResultado = false;
    pantalla.value = numeroGuardado + " " + operacion;
  }

  if (valor === "=") {
    if (numero === "" && numeroGuardado !== "") {
      numero = numeroGuardado;
    }
    calcularResultado();
  }

  if (valor === "%") {
    if (numero !== "") {
      let num = parseFloat(numero);
      numero = (num / 100).toString();
      pantalla.value = numero;
    }
  }

  if (valor === "+/-") {
    if (numero !== "" && numero !== "0") {
      if (numero.startsWith("-")) {
        numero = numero.substring(1);
      } else {
        numero = "-" + numero;
      }
      pantalla.value = numero;
    }
  }

  if (valor === "AC") {
    numero = "";
    numeroGuardado = "";
    operacion = "";
    ultimoResultado = false;
    pantalla.value = "0";
  }

  if (valor === "CE") {
    if (ultimoResultado) {
      numero = "";
      ultimoResultado = false;
      pantalla.value = "0";
    } else {
      numero = numero.slice(0, -1);
      pantalla.value = numero || "0";
    }
  }
};

const multiplicar = (a, b) => a * b;
const potencia = (a, b) => a ** b;

const calcularResultado = () => {
  let resultado = 0;
  let num1 = parseFloat(numeroGuardado);
  let num2 = parseFloat(numero);

  if (isNaN(num1)) num1 = 0;
  if (isNaN(num2)) num2 = 0;

  switch (operacion) {
    case "+":
      resultado = num1 + num2;
      break;
    case "-":
      resultado = num1 - num2;
      break;
    case "*":
      resultado = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        pantalla.value = "Error";
        numero = "";
        numeroGuardado = "";
        operacion = "";
        return;
      }
      resultado = num1 / num2;
      break;
    default:
      resultado = num2;
  }

  if (Number.isFinite(resultado)) {
    resultado = Math.round(resultado * 1e15) / 1e15;
    pantalla.value = resultado.toString();
    numero = resultado.toString();
    numeroGuardado = "";
    operacion = "";
    ultimoResultado = true;
  }
};

const manejarTeclado = (e) => {
  const key = e.key;

  if (key >= "0" && key <= "9") {
    presionar(key);
    e.preventDefault();
  } else if (key === ".") {
    presionar(".");
    e.preventDefault();
  } else if (key === "+") {
    presionar("+");
    e.preventDefault();
  } else if (key === "-") {
    presionar("-");
    e.preventDefault();
  } else if (key === "*") {
    presionar("*");
    e.preventDefault();
  } else if (key === "/") {
    presionar("/");
    e.preventDefault();
  } else if (key === "Enter" || key === "=") {
    presionar("=");
    e.preventDefault();
  } else if (key === "Escape") {
    presionar("AC");
    e.preventDefault();
  } else if (key === "Backspace") {
    presionar("CE");
    e.preventDefault();
  } else if (key === "%") {
    presionar("%");
    e.preventDefault();
  }
};


document.querySelectorAll(".button").forEach((boton) => {
  boton.addEventListener("click", () => {
    presionar(boton.value);
  });
});

document.addEventListener("keydown", manejarTeclado);

pantalla.value = "0";
