import React, { useState, useEffect } from "react";          //Importa React y hooks necesarios
import "./index.css";                                        //Importa estilos CSS                           

export default function Semaforo() {                         //Define el componente Semaforo
  const baseColors = ["red", "yellow", "green"];             //Define los colores base del semáforo
  const [colors1, setColors1] = useState([...baseColors]);   //Estado para los colores del primer semáforo
  const [color1, setColor1] = useState("red");               //Estado para el color activo del primer semáforo
  const [colors2, setColors2] = useState([...baseColors]);   //Estado para los colores del segundo semáforo
  const [color2, setColor2] = useState("green");             //Estado para el color activo del segundo semáforo

  const updateColor2 = (newColor1) => {                  //Actualiza el color del segundo semáforo basado en el color del primero
    if (newColor1 === "red") setColor2("green");         // Si el primer semáforo es rojo, el segundo es verde
    else if (newColor1 === "green") setColor2("red");    // Si el primer semáforo es verde, el segundo es rojo
    else if (newColor1 === "yellow" || newColor1 === "purple") setColor2("red");  // Si el primer semáforo es amarillo o púrpura, el segundo es rojo
  };

  const changeColor1 = (newColor) => {               //Cambia el color del primer semáforo y actualiza el segundo
    setColor1(newColor);                             // Actualiza el color del primer semáforo
    updateColor2(newColor);              // Actualiza el color del segundo semáforo basado en el nuevo color del primero    
  };

  useEffect(() => {                             //Efecto para cambiar el color del primer semáforo cada 3 segundos
    const interval = setInterval(() => {        // Configura un intervalo para cambiar el color
      const currentIndex = colors1.indexOf(color1);                // Obtiene el índice del color actual
      const nextIndex = (currentIndex + 1) % colors1.length;       // Calcula el siguiente índice
      changeColor1(colors1[nextIndex]);                            // Cambia al siguiente color
    }, 3000);                                                      // Cambia el color cada 3 segundos
    return () => clearInterval(interval);                          // Limpia el intervalo al desmontar el componente
  }, [color1, colors1]);                                           // Dependencias del efecto: color1 y colors1

  const togglePurple = () => {                                      //Función para alternar el color púrpura en los semáforos
    if (colors1.includes("purple")) {                               // Si el color púrpura ya está presente, lo elimina
      setColors1(colors1.filter((c) => c !== "purple"));            // Elimina púrpura de colors1
      setColors2(colors2.filter((c) => c !== "purple"));            // Elimina púrpura de colors2
      if (color1 === "purple") setColor1("red"); // Si el color activo del primer semáforo es púrpura, lo cambia a rojo
      if (color2 === "purple") setColor2("red"); // Si el color activo del segundo semáforo es púrpura, lo cambia a rojo
    } else {                                                        // Si el color púrpura no está presente, lo agrega
      setColors1([...colors1, "purple"]);                           // Agrega púrpura a colors1
      setColors2([...colors2, "purple"]);                           // Agrega púrpura a colors2
    }
  };

  const renderTrafficLight = (activeColor, colors, onClickLight, vertical = true) => (   //Función para renderizar un semáforo
    <div className={`traffic-light ${vertical ? "vertical" : "horizontal"}`}>            {/* Clase para el semáforo, vertical u horizontal según el parámetro */}
      {colors.map((c) => (             // Mapea los colores para crear los elementos del semáforo
        <div
          key={c}                                                         // Clave única para cada color
          onClick={() => onClickLight(c)}                                 // Maneja el clic en el color del semáforo
          className={`light ${c} ${activeColor === c ? "active" : ""}`}   // Clase para el color del semáforo, activa si es el color actual
        />
      ))}
    </div>
  );

  return (
    <div className="Semaforo-container">                {/* Contenedor principal del componente Semáforo */}
      <h1>INTERSECCIÓN</h1>                 {/* Título del componente */}
      <div className="Semaforo">                        {/* Contenedor del semáforo */}
        <div className="road horizontal"></div>         {/* Carril horizontal */}
        <div className="road vertical"></div>           {/* Carril vertical */}
        <div className="crosswalk top"></div>           {/* Paso peatonal superior */}
        <div className="crosswalk bottom"></div>        {/* Paso peatonal inferior */}
        <div className="crosswalk left"></div>          {/* Paso peatonal izquierdo */}
        <div className="crosswalk right"></div>         {/* Paso peatonal derecho */}

        <div className="traffic-wrapper top-left">       {/* Contenedor del semáforo superior izquierdo */}
          {renderTrafficLight(color1, colors1, changeColor1, true)}       {/* Renderiza el semáforo con el color activo y la función de cambio de color */}
        </div>
        <div className="traffic-wrapper top-right">        {/* Contenedor del semáforo superior derecho */}
          {renderTrafficLight(color2, colors2, (c) => {    // Renderiza el semáforo con el color activo y la función de cambio de color
            setColor2(c);                                  // Actualiza el color activo del segundo semáforo
            if (c === "red") setColor1("green");           // Si el segundo semáforo es rojo, el primero se pone verde
            else if (c === "green") setColor1("red");      // Si el segundo semáforo es verde, el primero se pone rojo
            else if (c === "yellow" || c === "purple") setColor1("red");   // Si el segundo semáforo es amarillo o púrpura, el primero se pone rojo
          }, false)}                                       {/* El segundo parámetro false indica que este semáforo no es vertical */}
        </div>
        <div className="traffic-wrapper bottom-left">      {/* Contenedor del semáforo inferior izquierdo */}
          {renderTrafficLight(color2, colors2, (c) => {    // Renderiza el semáforo con el color activo y la función de cambio de color
            setColor2(c);                                  // Actualiza el color activo del segundo semáforo
            if (c === "red") setColor1("green");           // Si el segundo semáforo es rojo, el primero se pone verde
            else if (c === "green") setColor1("red");      // Si el segundo semáforo es verde, el primero se pone rojo
            else if (c === "yellow" || c === "purple") setColor1("red");   // Si el segundo semáforo es amarillo o púrpura, el primero se pone rojo
          }, false)}                                       {/* El segundo parámetro false indica que este semáforo no es vertical */}
        </div>
        <div className="traffic-wrapper bottom-right">     {/* Contenedor del semáforo inferior derecho */}
          {renderTrafficLight(color1, colors1, changeColor1, true)}         {/* Renderiza el semáforo con el color activo y la función de cambio de color */}
        </div>
      </div>
      <h2>Para cambiar manualmente la luz tambien puedes pulsar encima de la luz</h2> {/* Instrucciones para cambiar manualmente la luz */}
      <button className="purple-btn" onClick={togglePurple}>                 {/* Botón para alternar el color púrpura */}
        Añadir/quitar luz púrpura
      </button>
      <button className="manual-btn" onClick={() => {               // Botón para cambiar manualmente el color del primer semáforo 
          const currentIndex = colors1.indexOf(color1);             // Obtiene el índice del color actual           
          const nextIndex = (currentIndex + 1) % colors1.length;    // Calcula el siguiente índice
          changeColor1(colors1[nextIndex]);                         // Cambia al siguiente color manualmente
        }}>
        Cambiar luz manualmente                                     {/* Texto del botón para cambiar la luz manualmente */}
      </button>

    </div>
  );
}
