import type { MigrationInterface, QueryRunner } from 'typeorm';

export class PedidoApprovalStates1796256000000 implements MigrationInterface {
  name = 'PedidoApprovalStates1796256000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE pedido
      MODIFY COLUMN estado ENUM(
        'pendiente',
        'aprobado',
        'rechazado',
        'en_proceso',
        'terminado',
        'entregado',
        'cancelado',
        'cotizacion',
        'cotizacion_enviada'
      ) NOT NULL DEFAULT 'pendiente'
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE pedido SET estado = 'cancelado' WHERE estado = 'rechazado'`,
    );
    await queryRunner.query(
      `UPDATE pedido SET estado = 'pendiente' WHERE estado = 'aprobado'`,
    );
    await queryRunner.query(`
      ALTER TABLE pedido
      MODIFY COLUMN estado ENUM(
        'pendiente',
        'en_proceso',
        'terminado',
        'entregado',
        'cancelado',
        'cotizacion',
        'cotizacion_enviada'
      ) NOT NULL DEFAULT 'pendiente'
    `);
  }
}
