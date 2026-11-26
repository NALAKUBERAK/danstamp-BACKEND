CREATE TABLE tipo_trabajo (
  id_tipo_trabajo INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(30) NOT NULL,
  descripcion VARCHAR(200) NULL,
  costo DECIMAL(12,2) NOT NULL DEFAULT 0,
  tiempo_estimado_dias INT NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  PRIMARY KEY (id_tipo_trabajo),
  UNIQUE KEY UQ_tipo_trabajo_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE pedido (
  id_pedido INT NOT NULL AUTO_INCREMENT,
  id_cliente INT NOT NULL,
  id_operario INT NULL,
  fecha_pedido DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_entrega_estimada DATE NULL,
  direccion_entrega VARCHAR(200) NOT NULL,
  subtotal_productos DECIMAL(12,2) NOT NULL DEFAULT 0,
  total_trabajos DECIMAL(12,2) NOT NULL DEFAULT 0,
  total DECIMAL(12,2) NOT NULL DEFAULT 0,
  estado ENUM(
    'pendiente',
    'en_proceso',
    'terminado',
    'entregado',
    'cancelado',
    'cotizacion',
    'cotizacion_enviada'
  ) NOT NULL DEFAULT 'pendiente',
  observaciones TEXT NULL,
  PRIMARY KEY (id_pedido),
  KEY IDX_pedido_cliente (id_cliente),
  KEY IDX_pedido_operario (id_operario),
  CONSTRAINT FK_pedido_cliente
    FOREIGN KEY (id_cliente) REFERENCES users (id_usuario)
    ON DELETE CASCADE,
  CONSTRAINT FK_pedido_operario
    FOREIGN KEY (id_operario) REFERENCES users (id_usuario)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE detalle_pedido (
  id_detalle INT NOT NULL AUTO_INCREMENT,
  id_pedido INT NOT NULL,
  id_producto INT NULL,
  id_tipo_trabajo INT NULL,
  id_diseno INT NULL,
  cantidad INT NOT NULL DEFAULT 1,
  precio_unitario DECIMAL(12,2) NOT NULL,
  costo_trabajo_unitario DECIMAL(12,2) NOT NULL DEFAULT 0,
  subtotal DECIMAL(12,2) NOT NULL,
  ubicacion_estampado VARCHAR(300) NULL,
  especificaciones VARCHAR(255) NULL,
  PRIMARY KEY (id_detalle),
  KEY IDX_detalle_pedido (id_pedido),
  KEY IDX_detalle_producto (id_producto),
  KEY IDX_detalle_tipo_trabajo (id_tipo_trabajo),
  KEY IDX_detalle_diseno (id_diseno),
  CONSTRAINT FK_detalle_pedido
    FOREIGN KEY (id_pedido) REFERENCES pedido (id_pedido)
    ON DELETE CASCADE,
  CONSTRAINT FK_detalle_producto
    FOREIGN KEY (id_producto) REFERENCES producto (id_producto)
    ON DELETE SET NULL,
  CONSTRAINT FK_detalle_tipo_trabajo
    FOREIGN KEY (id_tipo_trabajo) REFERENCES tipo_trabajo (id_tipo_trabajo)
    ON DELETE SET NULL,
  CONSTRAINT FK_detalle_diseno
    FOREIGN KEY (id_diseno) REFERENCES diseno (id_diseno)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE historial_pedido (
  id_historial INT NOT NULL AUTO_INCREMENT,
  id_pedido INT NOT NULL,
  id_usuario INT NOT NULL,
  estado_anterior VARCHAR(30) NOT NULL,
  estado_nuevo VARCHAR(30) NOT NULL,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  comentario VARCHAR(255) NULL,
  PRIMARY KEY (id_historial),
  KEY IDX_historial_pedido (id_pedido),
  KEY IDX_historial_usuario (id_usuario),
  CONSTRAINT FK_historial_pedido
    FOREIGN KEY (id_pedido) REFERENCES pedido (id_pedido)
    ON DELETE CASCADE,
  CONSTRAINT FK_historial_usuario
    FOREIGN KEY (id_usuario) REFERENCES users (id_usuario)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE movimiento_inventario (
  id_movimiento INT NOT NULL AUTO_INCREMENT,
  id_producto INT NOT NULL,
  id_usuario INT NOT NULL,
  id_pedido INT NULL,
  tipo ENUM('entrada', 'salida', 'ajuste') NOT NULL,
  cantidad INT NOT NULL,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  observacion VARCHAR(255) NULL,
  PRIMARY KEY (id_movimiento),
  KEY IDX_movimiento_producto (id_producto),
  KEY IDX_movimiento_usuario (id_usuario),
  KEY IDX_movimiento_pedido (id_pedido),
  CONSTRAINT FK_movimiento_producto
    FOREIGN KEY (id_producto) REFERENCES producto (id_producto)
    ON DELETE CASCADE,
  CONSTRAINT FK_movimiento_usuario
    FOREIGN KEY (id_usuario) REFERENCES users (id_usuario)
    ON DELETE CASCADE,
  CONSTRAINT FK_movimiento_pedido
    FOREIGN KEY (id_pedido) REFERENCES pedido (id_pedido)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
