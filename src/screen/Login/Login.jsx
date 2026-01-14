import React, { useState } from "react";
import axios from "axios";
import "../../index.css";
import { FondoLogin, FDLC2026 } from "../../assets";
import { useNavigate } from "react-router-dom";

export default function AuthForm() {

    const nav = useNavigate()
    // 1. Estado para capturar los datos de los inputs
    const [datos, setDatos] = useState({
        nombre: "",
        dni: "",
        celular: ""
    });

    // 2. Función para actualizar el estado automáticamente
    const manejarCambio = (e) => {
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        });
    };

    // 3. Función para enviar los datos por POST
    const manejarEnvio = async (e) => {
        e.preventDefault(); // Evita que la página se recargue

        try {
            const respuesta = await axios.post("http://tu-api.com/usuarios", datos, { // <--- Cambia por la URL 
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (respuesta.ok) {
                nav('/ruleta');
                alert("¡Datos guardados con éxito!");
                // Aquí podrías usar useNavigate para ir a la ruleta
            } else {
                alert("Hubo un error al guardar los datos.");
            }
        } catch (error) {
            console.error("Error de conexión:", error);
            alert("No se pudo conectar con el servidor.");
        }
    };

    return (
        <div
            className="autenticacion-fondo imagen-fondo"
            style={{ backgroundImage: `url(${FondoLogin})` }}
        >
            {/* Cambiamos el div por un FORM para capturar el envío */}
            <form className="autenticacion-tarjeta"/*  onSubmit={manejarEnvio} */>
                {/* Logo */}
                <div className="contenedor-logo">
                    <img className="logo-login" src={FDLC2026} alt="FDLC" />
                </div>

                <h1 className="autenticacion-titulo">Tus Datos</h1>

                {/* Nombre completo */}
                <div className="autenticacion-campo">
                    <label>Nombre Completo</label>
                    <input
                        type="text"
                        name="nombre"
                        placeholder="Peter Parker"
                        value={datos.nombre}
                        onChange={manejarCambio}
                        required
                    />
                </div>
                {/* DNI */}
                <div className="autenticacion-campo">
                    <label>DNI</label>
                    <input
                        type="text"
                        name="dni"
                        placeholder="00.000.000"
                        value={datos.dni}
                        onChange={manejarCambio}
                        required
                    />
                </div>
                {/* Celular */}
                <div className="autenticacion-campo">
                    <label>Celular</label>
                    <input
                        type="text"
                        name="celular"
                        placeholder="000-000-000"
                        value={datos.celular}
                        onChange={manejarCambio}
                        required
                    />
                </div>
                {/* Botón de envío */}
                {/* <button type="submit" className="autenticacion-boton"> */}
                <button onClick={() => { nav('/Ruleta') }} className="autenticacion-boton">
                    Cargar y Jugar
                </button>
            </form>
        </div>
    );
}