import { TableColumn, TableIndex } from 'typeorm';
import type { MigrationInterface, QueryRunner } from 'typeorm';

export class PasswordResetOtp1796256000001 implements MigrationInterface {
  name = 'PasswordResetOtp1796256000001';

  async up(queryRunner: QueryRunner): Promise<void> {
    const tableName = 'password_reset_token';
    const table = await queryRunner.getTable(tableName);
    if (!table) throw new Error(`Missing required table: ${tableName}`);

    if (!(await queryRunner.hasColumn(tableName, 'token_type'))) {
      await queryRunner.query(
        'UPDATE password_reset_token SET expires_at = CURRENT_TIMESTAMP',
      );
      await queryRunner.addColumn(
        tableName,
        new TableColumn({
          name: 'token_type',
          type: 'enum',
          enum: ['code', 'grant'],
          default: "'code'",
        }),
      );
    }

    if (!(await queryRunner.hasColumn(tableName, 'attempts'))) {
      await queryRunner.addColumn(
        tableName,
        new TableColumn({
          name: 'attempts',
          type: 'tinyint',
          unsigned: true,
          default: 0,
        }),
      );
    }

    if (!(await queryRunner.hasColumn(tableName, 'verified_at'))) {
      await queryRunner.addColumn(
        tableName,
        new TableColumn({
          name: 'verified_at',
          type: 'datetime',
          isNullable: true,
        }),
      );
    }

    if (
      !table.indices.some(
        (index) => index.name === 'IDX_password_reset_user_type_expiry',
      )
    ) {
      await queryRunner.createIndex(
        tableName,
        new TableIndex({
          name: 'IDX_password_reset_user_type_expiry',
          columnNames: ['id_usuario', 'token_type', 'expires_at'],
        }),
      );
    }

    if (!table.indices.some((index) => index.name === 'UQ_password_reset_user')) {
      await queryRunner.createIndex(
        tableName,
        new TableIndex({
          name: 'UQ_password_reset_user',
          columnNames: ['id_usuario'],
          isUnique: true,
        }),
      );
    }
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    const tableName = 'password_reset_token';
    const table = await queryRunner.getTable(tableName);
    if (!table) throw new Error(`Missing required table: ${tableName}`);

    if (table.indices.some((index) => index.name === 'UQ_password_reset_user')) {
      await queryRunner.dropIndex(tableName, 'UQ_password_reset_user');
    }
    if (
      table.indices.some(
        (index) => index.name === 'IDX_password_reset_user_type_expiry',
      )
    ) {
      await queryRunner.dropIndex(
        tableName,
        'IDX_password_reset_user_type_expiry',
      );
    }
    if (await queryRunner.hasColumn(tableName, 'verified_at')) {
      await queryRunner.dropColumn(tableName, 'verified_at');
    }
    if (await queryRunner.hasColumn(tableName, 'attempts')) {
      await queryRunner.dropColumn(tableName, 'attempts');
    }
    if (await queryRunner.hasColumn(tableName, 'token_type')) {
      await queryRunner.dropColumn(tableName, 'token_type');
    }
  }
}
