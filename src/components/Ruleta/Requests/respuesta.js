import { isAxiosError } from "axios";
import { axios } from "../../utils/axios";

//lee el id y lo manda 

export const validarRespuesta = async (id) => {
  try {
    const response = await axios().get(`/responder?respuestaId=${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
