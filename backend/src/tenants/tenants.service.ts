import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tenant, TenantDocument } from './tenant.schema';

@Injectable()
export class TenantsService {
  constructor(@InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>) {}

  async findAll(): Promise<Tenant[]> {
    return this.tenantModel.find().exec();
  }

  async findOne(id: string): Promise<Tenant | null> {
    return this.tenantModel.findById(id).exec();
  }

  async findBySubdomain(subdomain: string): Promise<Tenant | null> {
    return this.tenantModel.findOne({ subdomain }).exec();
  }

  async create(tenantData: Partial<Tenant>): Promise<Tenant> {
    const createdTenant = new this.tenantModel(tenantData);
    return createdTenant.save();
  }

  async update(id: string, tenantData: Partial<Tenant>): Promise<Tenant | null> {
    return this.tenantModel.findByIdAndUpdate(id, tenantData, { new: true }).exec();
  }

  async delete(id: string): Promise<any> {
    return this.tenantModel.findByIdAndDelete(id).exec();
  }

  async getStats() {
    const totalMRR = await this.tenantModel.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: null, total: { $sum: '$revenue' } } }
    ]);

    const activeSubscriptions = await this.tenantModel.countDocuments({ status: 'active' }).exec();
    const trialHotels = await this.tenantModel.countDocuments({ status: 'trial' }).exec();
    const expiredHotels = await this.tenantModel.countDocuments({ status: 'expired' }).exec();

    return {
      totalMRR: totalMRR[0]?.total || 0,
      activeSubscriptions,
      trialHotels,
      expiredHotels,
    };
  }
}