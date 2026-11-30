import { ApiService } from "./ApiService";

class AppointmentService extends ApiService{
    constructor(){
        super("/appointments")
    }

    async getAll(){
        var response = await this.instance.get('');
        return response.data;
    }
    async getByPatientId(id){
        var response = await this.instance.get(`${id}`)
        return response.data;
    }
    async create(params={}){
        var response = await this.instance.post('',params)
        return response.data;
    }
    async updateToDone(appointmentId){
        const params={status:'done'}
        var response =await this.instance.patch(`${appointmentId}`,params)
        return response.data;
    }
}

export const appointmentHttp = new AppointmentService();