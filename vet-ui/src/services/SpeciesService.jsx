import { ApiService } from "./ApiService";

class SpeciesService extends ApiService{
    constructor(){
        super('/species')
    }
    async insert(params={}){
        var response = await this.instance.post(``, params)
        return response.data;
    }
}

export const speciesHttp= new SpeciesService();