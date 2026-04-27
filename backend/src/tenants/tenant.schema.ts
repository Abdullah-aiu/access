import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TenantDocument = Tenant & Document;

@Schema()
export class Tenant {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, unique: true })
  subdomain!: string;

  @Prop({ default: 'active' })
  status!: 'active' | 'trial' | 'expired' | 'suspended';

  @Prop()
  subscriptionEnd?: Date;

  @Prop({ default: 0 })
  employees!: number;

  @Prop({ default: 0 })
  rooms!: number;

  @Prop({ default: 0 })
  revenue!: number;

  @Prop({ default: Date.now })
  createdAt!: Date;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);