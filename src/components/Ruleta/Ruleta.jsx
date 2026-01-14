import "../../index.css";
import { girar } from "./handler";
import { useEffect, useState } from "react";
import ModalPregunta from "../ModalPregunta/ModalPregunta";
import { useQuery } from "@tanstack/react-query";
import { obtenerPregunta } from "./Requests/pregunta.js";
import { CapiPNG, FondoRuleta } from "../../assets"; // Importación nombrada desde el index


//Componente Cuerpo que maneja la lógica principal del juego de ruleta.
const Ruleta = () => {
    const [categoriaId, setCategoriaId] = useState(null);
    //guarda el ID de la categoría que salió en la ruleta
    const [modalPregunta, setModalPregunta] = useState(false);
    //controla si el modal está abierto o cerrado
    const [pregunta, setPregunta] = useState(null);
    // //guarda la pregunta obtenida de la API
    const {
        data: datapregunta,
        isFetching,
    } = useQuery({
        queryKey: ["obtenerPregunta", categoriaId],
        ////Identifica la consulta. Cambia cada vez que cambia categoriaId.
        queryFn: () => obtenerPregunta(categoriaId),
        //Llama a obtenerPregunta(categoriaId) para traer la pregunta.
        enabled: categoriaId !== null,
        refetchOnWindowFocus: false,
    });

    // Efecto que se ejecuta cuando cambia datapregunta
    useEffect(() => {
        if (datapregunta) {
            setPregunta(datapregunta);
            // Guarda la pregunta obtenida
            setModalPregunta(true);
            // // Abre el modal para mostrar la pregunta
        }
    }, [datapregunta]);

    // Renderiza el Cuerpo

    return (
        <div className="parent">
            <div className="divruleta">
                <div className="container">
                    <div className="wheel" id="wheel">
                        {/* Contenedor de la ruleta // secciones de la ruleta con sus respectivos emojis y colores */}
                        <div
                            id="1"
                            className="seccion triangulo"
                            style={{ "--i": 0, "--clr": "#9EC979" }}
                        >
                            <p className="emoji">🌞</p>
                        </div>
                        <div
                            id="2"
                            className="seccion triangulo"
                            style={{ "--i": 1, "--clr": "#EA5E50" }}
                        >
                            <p className="emoji">🔥</p>
                        </div>
                        <div
                            id="3"
                            className="seccion triangulo"
                            style={{ "--i": 2, "--clr": "#A3D7DD" }}
                        >
                            <p className="emoji">💧</p>
                        </div>
                        <div
                            id="4"
                            className="seccion triangulo"
                            style={{ "--i": 3, "--clr": "#7e29d4" }}
                        >
                            <p className="emoji">🔮</p>
                        </div>
                    </div>
                    {/* Botón para girar la ruleta */}
                    <img className="capi-personaje" src={CapiPNG} alt="capiflecha" />
                    <button
                        id="spinBtn"
                        className="spinBtn"
                        onClick={() => {
                            girar(setCategoriaId);
                        }}
                    >
                        {" "}
                        🎯 Girar Ruleta{" "}
                    </button>
                    <p id="resultado"></p>
                </div>
            </div>
            <div className="divmodal">
                {modalPregunta && pregunta && (
                    <ModalPregunta
                        pregunta={pregunta}
                        onClose={() => {
                            setModalPregunta(false);
                            setPregunta(null);
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export default Ruleta;
