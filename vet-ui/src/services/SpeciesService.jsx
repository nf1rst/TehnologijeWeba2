import { ApiService } from "./ApiService";

class SpeciesService extends ApiService{
    constructor(){
        super('/species')
    }
    async insert(params={}){
        const response = await this.instance.post(``, params)
        return response.data;
    }
    async delete(id){
        const response = await this.instance.delete(`${id}`)
        return response.data
    }
}

export const speciesHttp= new SpeciesService();