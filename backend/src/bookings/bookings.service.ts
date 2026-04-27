import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking, BookingDocument } from './booking.schema';

@Injectable()
export class BookingsService {
  constructor(@InjectModel(Booking.name) private bookingModel: Model<BookingDocument>) {}

  async findAll(tenantId: string): Promise<Booking[]> {
    return this.bookingModel.find({ tenantId }).exec();
  }

  async findOne(id: string, tenantId: string): Promise<Booking | null> {
    return this.bookingModel.findOne({ _id: id, tenantId }).exec();
  }

  async create(bookingData: Partial<Booking>): Promise<Booking> {
    const createdBooking = new this.bookingModel(bookingData);
    return createdBooking.save();
  }

  async update(id: string, tenantId: string, bookingData: Partial<Booking>): Promise<Booking | null> {
    return this.bookingModel.findOneAndUpdate({ _id: id, tenantId }, bookingData, { new: true }).exec();
  }

  async delete(id: string, tenantId: string): Promise<any> {
    return this.bookingModel.findOneAndDelete({ _id: id, tenantId }).exec();
  }

  async checkIn(id: string, tenantId: string): Promise<Booking | null> {
    return this.bookingModel.findOneAndUpdate(
      { _id: id, tenantId },
      { status: 'checked_in' },
      { new: true }
    ).exec();
  }

  async checkOut(id: string, tenantId: string): Promise<Booking | null> {
    return this.bookingModel.findOneAndUpdate(
      { _id: id, tenantId },
      { status: 'checked_out' },
      { new: true }
    ).exec();
  }
}