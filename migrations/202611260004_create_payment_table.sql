CREATE TABLE IF NOT EXISTS pago (
  id_pago INT NOT NULL AUTO_INCREMENT,
  id_pedido INT NOT NULL,
  metodo ENUM(
    'efectivo',
    'transferencia',
    'tarjeta',
    'nequi',
    'daviplata',
    'bre-b',
    'bancolombia'
  ) NOT NULL,
  estado ENUM('pendiente', 'validado', 'rechazado') NOT NULL DEFAULT 'pendiente',
  monto DECIMAL(12,2) NOT NULL,
  fecha_pago DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  comprobante_url VARCHAR(255) NULL,
  referencia VARCHAR(100) NULL,
  id_operario_valida INT NULL,
  fecha_validacion DATETIME NULL,
  observacion VARCHAR(255) NULL,
  PRIMARY KEY (id_pago),
  KEY IDX_pago_pedido (id_pedido),
  KEY IDX_pago_operario_valida (id_operario_valida),
  CONSTRAINT FK_pago_pedido
    FOREIGN KEY (id_pedido) REFERENCES pedido (id_pedido)
    ON DELETE CASCADE,
  CONSTRAINT FK_pago_operario_valida
    FOREIGN KEY (id_operario_valida) REFERENCES users (id_usuario)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
