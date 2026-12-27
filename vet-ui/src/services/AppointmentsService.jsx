import { ApiService } from "./ApiService";

class AppointmentService extends ApiService{
    constructor(){
        super("/appointments")
    }

    async getAll(){
        var response = await this.instance.get('');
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
    async getAppointmentsByPatientId(id){
        const params = {patientId: id}
        var response = await this.instance.get(``, params);
        return response.data;
    }
    async deleteAppointment(id){
        var reponse = this.instance.delete(`${id}`)
        return response.data;
    }
    async updateStatus(id, params={}){
        const response = await this.instance.patch(`/${id}`, params)
        return response.data;
    }

}

export const appointmentHttp = new AppointmentService();