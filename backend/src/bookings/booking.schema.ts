import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BookingDocument = Booking & Document;

@Schema()
export class Booking {
  @Prop({ required: true })
  tenantId!: string;

  @Prop({ required: true })
  roomId!: string;

  @Prop({ required: true })
  guestName!: string;

  @Prop()
  guestEmail?: string;

  @Prop()
  guestPhone?: string;

  @Prop({ required: true })
  checkIn!: Date;

  @Prop({ required: true })
  checkOut!: Date;

  @Prop({ default: 'confirmed' })
  status!: 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';

  @Prop()
  totalAmount?: number;

  @Prop()
  notes?: string;

  @Prop({ default: Date.now })
  createdAt!: Date;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);