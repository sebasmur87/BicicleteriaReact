-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 04, 2026 at 10:29 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bicicleteria_sa`
--

-- --------------------------------------------------------

--
-- Table structure for table `categoria`
--

CREATE TABLE `categoria` (
  `id_categoria` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(100) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categoria`
--

INSERT INTO `categoria` (`id_categoria`, `nombre`, `descripcion`, `activo`) VALUES
(1, 'Bicicletas', 'Bicicletas de diferentes tipos', 1),
(2, 'Accesorios', 'Accesorios para bicicletas', 1),
(3, 'Repuestos', 'Repuestos y componentes', 1);

-- --------------------------------------------------------

--
-- Table structure for table `cliente`
--

CREATE TABLE `cliente` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `correo` varchar(150) NOT NULL,
  `direccion` varchar(200) NOT NULL,
  `cargo` varchar(50) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `rol_id` int(11) NOT NULL DEFAULT 3,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cliente`
--

INSERT INTO `cliente` (`id`, `nombre`, `apellido`, `telefono`, `correo`, `direccion`, `cargo`, `password_hash`, `rol_id`, `activo`) VALUES
(1, 'Luis', 'Martinez', '3001234567', 'prueba@bicicleteria.com', 'Bogota', NULL, '$argon2id$v=19$m=65536,t=3,p=4$uG/dMicMhndrSGQcnXCr3g$NozSjA6bkaOgJAANIXK0w5i8GSXRaL/qkdXWXKnGR5Q', 3, 1),
(2, 'Gabriel', 'Perez', '3254568794', 'perez@bicicleteria.com', 'calle 22', NULL, '$argon2id$v=19$m=65536,t=3,p=4$5OH8QIGu92pa0vzHFU2avQ$dxW6fl2XsROr1PDvMdQ1oy0f8GRjMalui15O8JkFlVI', 3, 1),
(3, 'Andres', 'Gomez', '3019876543', 'andres.admin@bicicleteria.com', 'Bogota', NULL, '$argon2id$v=19$m=65536,t=3,p=4$WG7awm+/W1UFnQ1Mz3Q//w$4dp3Q2mvku+Qxufg3jT03ylPBwy9PGfP6CiuLBLkvl8', 1, 1),
(4, 'Daniel', 'Ramirez', '3024567890', 'daniel@bicicleteria.com', 'Bogota', NULL, '$argon2id$v=19$m=65536,t=3,p=4$fuG+lhjmysgHPPaXHOiK1g$z2Pz7CXknYjMccso65SA7PlUVmQwyP2WMI+nnqf+Jpc', 2, 1),
(5, 'Kylian', 'Mbappes', '3215468798', 'kiki@gmail.com', 'Madrid, España', NULL, '$argon2id$v=19$m=65536,t=3,p=4$CltvgmM0HCz31AQWXY32cw$UA3rsXNY672GJ++ZUgDl6bBLChXsXITLA7P02/Y1Ab0', 3, 1),
(6, 'Andres', 'Figo', '316479498', 'hotelpruebatest@gmail.com', 'Calle 22', NULL, '$argon2id$v=19$m=65536,t=3,p=4$WyVmAEmi3j2HD7Vyx5frLg$PKBOHQYmN0ygdtBNzX7W9v/FtiIlPA+xpENOjdtfY5M', 3, 0),
(7, 'anyi', 'melo', '3123589865', 'anyi@gmail.com', 'transversal', NULL, '$argon2id$v=19$m=65536,t=3,p=4$k9239o3pTdQ6Wl+99vfUTA$hkJCbX9C1XPaX1WAL6vJjKc82LfFa/m8BbrVFoM22uc', 3, 1);

-- --------------------------------------------------------

--
-- Table structure for table `producto`
--

CREATE TABLE `producto` (
  `id_producto` int(11) NOT NULL,
  `nombre` varchar(30) NOT NULL,
  `descripcion` varchar(50) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `imagen` varchar(255) NOT NULL,
  `stock` int(11) NOT NULL,
  `est_disponibilidad` enum('Disponible','No Disponible') NOT NULL,
  `id_categoria` int(11) NOT NULL,
  `id_proveedor` int(11) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `producto`
--

INSERT INTO `producto` (`id_producto`, `nombre`, `descripcion`, `precio`, `imagen`, `stock`, `est_disponibilidad`, `id_categoria`, `id_proveedor`, `activo`) VALUES
(3, 'bicicleta', 'Azul', 25000.00, '/productos/bicicleta.jpg', 2, 'Disponible', 1, 1, 0),
(4, 'bicicleta', 'Azul', 2200.00, '/productos/bicicleta.jpg', 2, 'Disponible', 2, 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `proveedor`
--

CREATE TABLE `proveedor` (
  `id_proveedor` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `direccion` varchar(100) NOT NULL,
  `estado` enum('Disponible','No Disponible') NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `proveedor`
--

INSERT INTO `proveedor` (`id_proveedor`, `nombre`, `telefono`, `correo`, `direccion`, `estado`, `activo`) VALUES
(1, 'Proveedor Andino', '3001234567', 'andino@gmail.com', 'Bogota', 'Disponible', 1),
(2, 'Distribuciones Bike', '3017654328', 'bike@gmail.com', 'Medellin', 'Disponible', 1);

-- --------------------------------------------------------

--
-- Table structure for table `recuperacion_password`
--

CREATE TABLE `recuperacion_password` (
  `id` int(11) NOT NULL,
  `cliente_id` int(11) NOT NULL,
  `token_hash` varchar(255) NOT NULL,
  `fecha_expiracion` datetime NOT NULL,
  `utilizado` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `recuperacion_password`
--

INSERT INTO `recuperacion_password` (`id`, `cliente_id`, `token_hash`, `fecha_expiracion`, `utilizado`) VALUES
(1, 5, 'ff2506cd700236e7d13874e47334b7a0ce87aa841b17c37dc807dcfe5d35c706', '2026-12-03 18:02:40', 1),
(2, 5, '771fffa9f340d155a58d3ddeb73b21f626603a6a626ad4f9e2890d9b1f8a5cea', '2026-12-03 18:04:45', 0),
(3, 6, '6fa340c0ee33e0edbb63c43ae9954bfda061f819c8d124cd395363e88d20cb4e', '2026-12-03 18:07:07', 1),
(4, 6, '7bac584037cb041b50d684ddc89cffd73baff453e9d564daa4c97d66aa7b9661', '2026-12-03 18:20:13', 1),
(5, 5, 'ddb72ec4141af2673ff60928b6c423c8bd7f3df2efce943f2cd1f50c0f7a5a41', '2026-12-03 18:48:33', 0),
(6, 5, '216e940f24c75d69d232ec6ef6314b2af276fe1e526a6cafdb8205c9cf09f34c', '2026-12-03 18:50:57', 0),
(7, 6, 'f3e77b4083656772803470f32a1d147356b40eab7eda63319d4a83d952ce0dd3', '2026-12-03 18:53:58', 1);

-- --------------------------------------------------------

--
-- Table structure for table `rol`
--

CREATE TABLE `rol` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `rol`
--

INSERT INTO `rol` (`id`, `nombre`) VALUES
(1, 'administrador'),
(3, 'cliente'),
(2, 'empleado');

-- --------------------------------------------------------

--
-- Table structure for table `servicio`
--

CREATE TABLE `servicio` (
  `id_servicio` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(255) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `tiempo_estimado` varchar(50) NOT NULL,
  `estado` enum('Disponible','No Disponible') NOT NULL DEFAULT 'Disponible',
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `servicio`
--

INSERT INTO `servicio` (`id_servicio`, `nombre`, `descripcion`, `precio`, `tiempo_estimado`, `estado`, `activo`) VALUES
(1, 'Mantenimiento', 'Mantenimiento general a la bicicleta', 45000.00, '2 horas', 'Disponible', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categoria`
--
ALTER TABLE `categoria`
  ADD PRIMARY KEY (`id_categoria`);

--
-- Indexes for table `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`),
  ADD KEY `rol_id` (`rol_id`);

--
-- Indexes for table `producto`
--
ALTER TABLE `producto`
  ADD PRIMARY KEY (`id_producto`),
  ADD KEY `fk_producto_categoria` (`id_categoria`),
  ADD KEY `fk_producto_proveedor` (`id_proveedor`);

--
-- Indexes for table `proveedor`
--
ALTER TABLE `proveedor`
  ADD PRIMARY KEY (`id_proveedor`);

--
-- Indexes for table `recuperacion_password`
--
ALTER TABLE `recuperacion_password`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cliente_id` (`cliente_id`);

--
-- Indexes for table `rol`
--
ALTER TABLE `rol`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indexes for table `servicio`
--
ALTER TABLE `servicio`
  ADD PRIMARY KEY (`id_servicio`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categoria`
--
ALTER TABLE `categoria`
  MODIFY `id_categoria` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `cliente`
--
ALTER TABLE `cliente`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `producto`
--
ALTER TABLE `producto`
  MODIFY `id_producto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `proveedor`
--
ALTER TABLE `proveedor`
  MODIFY `id_proveedor` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `recuperacion_password`
--
ALTER TABLE `recuperacion_password`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `rol`
--
ALTER TABLE `rol`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `servicio`
--
ALTER TABLE `servicio`
  MODIFY `id_servicio` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cliente`
--
ALTER TABLE `cliente`
  ADD CONSTRAINT `cliente_ibfk_1` FOREIGN KEY (`rol_id`) REFERENCES `rol` (`id`);

--
-- Constraints for table `producto`
--
ALTER TABLE `producto`
  ADD CONSTRAINT `fk_producto_categoria` FOREIGN KEY (`id_categoria`) REFERENCES `categoria` (`id_categoria`),
  ADD CONSTRAINT `fk_producto_proveedor` FOREIGN KEY (`id_proveedor`) REFERENCES `proveedor` (`id_proveedor`);

--
-- Constraints for table `recuperacion_password`
--
ALTER TABLE `recuperacion_password`
  ADD CONSTRAINT `recuperacion_password_ibfk_1` FOREIGN KEY (`cliente_id`) REFERENCES `cliente` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
