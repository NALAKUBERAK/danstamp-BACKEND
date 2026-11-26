CREATE TABLE categoria (
  id_categoria INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(30) NOT NULL,
  description VARCHAR(200) NULL,
  estado TINYINT NOT NULL DEFAULT 1,
  PRIMARY KEY (id_categoria),
  UNIQUE KEY UQ_categoria_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE producto (
  id_producto INT NOT NULL AUTO_INCREMENT,
  id_categoria INT NULL,
  codigo VARCHAR(30) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT NULL,
  material VARCHAR(50) NULL,
  color VARCHAR(30) NULL,
  talla VARCHAR(30) NULL,
  precio_base DECIMAL(12,2) NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  stock_minimo INT NOT NULL DEFAULT 0,
  imagen_url VARCHAR(255) NULL,
  imagen_public_id VARCHAR(255) NULL,
  estado TINYINT NOT NULL DEFAULT 1,
  PRIMARY KEY (id_producto),
  KEY IDX_producto_categoria (id_categoria),
  CONSTRAINT FK_producto_categoria
    FOREIGN KEY (id_categoria) REFERENCES categoria (id_categoria)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
