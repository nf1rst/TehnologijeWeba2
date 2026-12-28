import { ApiService } from "./ApiService";

class AppointmentService extends ApiService{
    constructor(){
        super("/appointments")
    }

    async getAll(){
        const response = await this.instance.get('');
        return response.data;
    }
    async insert(data) {
        debugger
        const response = await this.instance.post('', data);
        return response.data;
    }
    async updateToDone(appointmentId){
        const params={status:'done'}
        const response =await this.instance.patch(`${appointmentId}`,params)
        return response.data;
    }
    async getAppointmentsByPatientId(id){
        const params = {patientId: id}
        const response = await this.instance.get(``, params);
        return response.data;
    }
    async deleteAppointment(id){
        const reponse = this.instance.delete(`${id}`)
        return response.data;
    }
    async update(id, data={}){
        const response = await this.instance.put(`/${id}`, data)
        return response.data;
    }

}

export const appointmentHttp = new AppointmentService();