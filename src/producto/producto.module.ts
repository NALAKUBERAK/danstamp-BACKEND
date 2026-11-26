import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { Categoria } from '../categoria/entities/categoria.entity';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';
import { AuthModule } from '../auth/auth.module';
import { AdminProductApprovalGuard } from './guards/admin-product-approval.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Producto, Categoria]), CloudinaryModule, AuthModule],
  controllers: [ProductoController],
  providers: [ProductoService, AdminProductApprovalGuard],
  exports: [ProductoService],
})
export class ProductoModule {}
