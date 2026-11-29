import { ApiService } from "./ApiService";

class OwnerService extends ApiService{
    constructor(){
        super("/owners")
    }

    async getAll(){
        const response = await this.instance.get();
        return response.data;
    }

    async getById(id){
        const response = await this.instance.get(`/${id}`)
        return response.data;
    }

    async createOwner(payload={}){
        const response = await this.instance.post('')
        return response.data;
    }

}

export const ownerHttp = new OwnerService(); 