import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RoomDocument = Room & Document;

@Schema()
export class Room {
  @Prop({ required: true })
  tenantId!: string;

  @Prop({ required: true })
  number!: string;

  @Prop({ required: true })
  type!: string;

  @Prop({ default: 'available' })
  status!: 'available' | 'occupied' | 'cleaning' | 'maintenance' | 'out_of_order';

  @Prop()
  price?: number;

  @Prop()
  capacity?: number;

  @Prop()
  amenities?: string[];

  @Prop({ default: Date.now })
  createdAt!: Date;
}

export const RoomSchema = SchemaFactory.createForClass(Room);