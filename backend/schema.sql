-- Base de datos de la veterinaria
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS veterinaria_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE veterinaria_db;

CREATE TABLE IF NOT EXISTS citas (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  mascota    VARCHAR(80)  NOT NULL,
  cliente    VARCHAR(120) NOT NULL,
  servicio   VARCHAR(120) NOT NULL,
  fecha      DATE         NOT NULL,
  hora       TIME         NOT NULL,
  estado     ENUM('solicitada','confirmada','atendida','rechazada','cancelada')
             NOT NULL DEFAULT 'solicitada',
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
             ON UPDATE CURRENT_TIMESTAMP
);

-- Citas de ejemplo (solo se insertan si la tabla está vacía)
INSERT INTO citas (mascota, cliente, servicio, fecha, hora, estado)
SELECT t.* FROM (
  SELECT 'Max' AS mascota, 'Ana López' AS cliente, 'Vacunación' AS servicio,
         CURDATE() AS fecha, '09:00' AS hora, 'solicitada' AS estado
  UNION ALL
  SELECT 'Luna', 'Carlos Pérez', 'Consulta general', CURDATE(), '10:30', 'confirmada'
  UNION ALL
  SELECT 'Rocky', 'María Gómez', 'Desparasitación', CURDATE(), '12:00', 'solicitada'
) AS t
WHERE NOT EXISTS (SELECT 1 FROM citas);

SELECT * FROM citas;