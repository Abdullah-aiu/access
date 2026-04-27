import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Room, RoomDocument } from './room.schema';

@Injectable()
export class RoomsService {
  constructor(@InjectModel(Room.name) private roomModel: Model<RoomDocument>) {}

  async findAll(tenantId: string): Promise<Room[]> {
    return this.roomModel.find({ tenantId }).exec();
  }

  async findOne(id: string, tenantId: string): Promise<Room | null> {
    return this.roomModel.findOne({ _id: id, tenantId }).exec();
  }

  async create(roomData: Partial<Room>): Promise<Room> {
    const createdRoom = new this.roomModel(roomData);
    return createdRoom.save();
  }

  async update(id: string, tenantId: string, roomData: Partial<Room>): Promise<Room | null> {
    return this.roomModel.findOneAndUpdate({ _id: id, tenantId }, roomData, { new: true }).exec();
  }

  async delete(id: string, tenantId: string): Promise<any> {
    return this.roomModel.findOneAndDelete({ _id: id, tenantId }).exec();
  }

  async updateStatus(id: string, tenantId: string, status: string): Promise<Room | null> {
    return this.roomModel.findOneAndUpdate({ _id: id, tenantId }, { status }, { new: true }).exec();
  }
}