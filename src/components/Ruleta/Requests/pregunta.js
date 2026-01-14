import axios, { isAxiosError } from "axios";


export const obtenerPregunta = async (categoriaId) => {
  try {
    const response = await axios().post(`/pregunta?categoria_id=1`);
    // const response = await axios().post(`/pregunta?categoria_id=${categoriaId}`); Este va cuando este todo cargado
    return response.data?.data;
  } catch (error) {
    throw error;
  }
};


