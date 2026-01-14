import React, { useState, useEffect } from "react";
//import "../../index.css";

const ModalPregunta = ({ pregunta, onClose }) => {
    // Estado para controlar si mostramos las opciones o no
    const [mostrarOpciones, setMostrarOpciones] = useState(false);
    const [segundos, setSegundos] = useState(10); // Opcional: para un contador visual

    useEffect(() => {
        // Reiniciar el estado si cambia la pregunta
        setMostrarOpciones(false);
        setSegundos(10);

        // Timer de 10 segundos para revelar las opciones
        const timerRevelar = setTimeout(() => {
            setMostrarOpciones(true);
        }, 10000);

        // Timer opcional para la cuenta regresiva visual
        const intervaloCuenta = setInterval(() => {
            setSegundos((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        console.log(entre);
        // Limpiar timers si el componente se desmonta
        return () => {
            clearTimeout(timerRevelar);
            clearInterval(intervaloCuenta);
        };
    }, [pregunta]);

    return (
        <div className="contenedor-modal-ajustado" style={{ "--i": 0, "--clr": "#0000ff" }}>
            <div className="modal-contenido">
                {/* 1. Mostrar Categoría */}
                <h2 className="categoria-titulo">
                    {pregunta?.categoria_nombre || "CATEGORÍA"}
                </h2>
                console.log(entre);
                {/* 2. Mostrar Pregunta */}
                <p className="pregunta-texto">{pregunta?.descripcion}</p>

                {/* 3. Mostrar Contador o Opciones */}
                {!mostrarOpciones ? (
                    <div className="espera-contenedor">
                        <p>Las opciones aparecerán en...</p>
                        <span className="contador-circulo">{segundos}</span>
                    </div>
                ) : (
                    <div className="opciones-grid animar-entrada">
                        {pregunta?.opciones?.map((opcion, index) => (
                            <button
                                key={index}
                                className="boton-opcion"
                                onClick={() => console.log("Elegiste:", opcion)}
                            >
                                {opcion.texto}
                            </button>
                        ))}
                    </div>
                )}
                console.log(entre);
                <button className="boton-cerrar-modal" onClick={onClose}>
                    Cerrar
                </button>
            </div>
        </div>
    );
};

export default ModalPregunta;