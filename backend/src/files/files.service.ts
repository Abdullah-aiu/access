import { Injectable } from '@nestjs/common';
import { CloudinaryService } from '../common/cloudinary/cloudinary.service';

@Injectable()
export class FilesService {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  async uploadFile(buffer: Buffer, folder = 'access') {
    return this.cloudinaryService.uploadBuffer(buffer, folder);
  }
}
