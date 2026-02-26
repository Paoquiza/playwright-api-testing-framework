import { BaseApi } from './BaseApi.js';

export class BookingApi extends BaseApi {
  async getAllBookings(params?: Record<string, string>) {
    return this.get('/booking', { params });
  }

  async getBooking(id: number) {
    return this.get(`/booking/${id}`);
  }

  async createBooking(data: unknown) {
    return this.post('/booking', data);
  }

  async updateBooking(id: number, data: unknown, token: string) {
    return this.put(`/booking/${id}`, data, {
      headers: { Cookie: `token=${token}` },
    });
  }

  async partialUpdateBooking(id: number, data: unknown, token: string) {
    return this.patch(`/booking/${id}`, data, {
      headers: { Cookie: `token=${token}` },
    });
  }

  async deleteBooking(id: number, token: string) {
    return this.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
  }

  async filterBookings(filters: {
    firstname?: string;
    lastname?: string;
    checkin?: string;
    checkout?: string;
  }) {
    const params: Record<string, string> = {};
    if (filters.firstname) params.firstname = filters.firstname;
    if (filters.lastname) params.lastname = filters.lastname;
    if (filters.checkin) params.checkin = filters.checkin;
    if (filters.checkout) params.checkout = filters.checkout;
    return this.getAllBookings(params);
  }
}
