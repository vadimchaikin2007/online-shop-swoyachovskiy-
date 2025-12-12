import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";

// =================================================================
// 0. КОНФИГУРАЦИЯ БАЗЫ ДАННЫХ И ПОРТ
// =================================================================
const MONGO_URI =
  "mongodb+srv://vadimchaikin2022_db_user:KUSxFzGCStbn2P4G@cluster0.prkfdil.mongodb.net/?appName=Cluster0";
const PORT = 4031;

// =================================================================
// 0.5. КОНФИГУРАЦИЯ Cloudinary
// =================================================================
const CLOUD_NAME = "ds3vga3nu";
const API_KEY = "423145471399159";
const API_SECRET = "XrTMZ7guflprHwQJYopMzVFPkAk";
const CLOUDINARY_FOLDER = ""; // Оставил пустым
cloudinary.config({
  cloud_name: CLOUD_NAME,
  api_key: API_KEY,
  api_secret: API_SECRET,
  secure: true,
});

// =================================================================
// 1. МОДЕЛЬ Mongoose для Продуктов
// =================================================================
const ProductSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image1: { type: String },
  image2: { type: String },
  image3: { type: String },
  image4: { type: String },
  amountInStock: { type: Number, default: 10 },
});

const Product = mongoose.model("Product", ProductSchema);

// =================================================================
// 2. ФУНКЦИЯ ПОДКЛЮЧЕНИЯ К БД
// =================================================================
const connectDB = async () => {
  if (MONGO_URI.startsWith("ВАШ_")) {
    console.error(
      "!!! ВНИМАНИЕ: MONGO_URI не установлен. API будет использовать заглушку. !!!"
    );
    return false;
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB успешно подключена!");
    return true;
  } catch (err) {
    console.error("Ошибка подключения к MongoDB:", err.message);
    return false;
  }
};

const app = express();
let isDBConnected = false;

// 3. КОНФИГУРАЦИЯ MIDDLEWARE
app.use(
  cors({
    origin: "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  })
);
app.use(express.json());

// =================================================================
// 4. СТАТИЧЕСКИЕ "ДАННЫЕ" (для одноразового импорта)
// =================================================================
const allProducts = [
  // ... ваш большой массив товаров (оставляем без изменений)
  {
    id: 1,
    name: "Swoyachovskiy Polo T-shirt", // Возвращено к читабельному формату
    price: 39.99,
    category: "Футболки/Поло",
    image1: "swoyachovskiy-polo-t-shirt-1.png",
    image2: "swoyachovskiy-polo-t-shirt-2.png",
    image3: "swoyachovskiy-polo-t-shirt-3.png",
    image4: "swoyachovskiy-polo-t-shirt-4.png",
    amountInStock: 10,
  },
  {
    id: 2,
    name: "Bomber Swoyachovskiy", // Возвращено к читабельному формату
    price: 55.5,
    category: "Куртки/Бомберы",
    image1: "bomber-swoyachovskiy-1.png",
    image2: "bomber-swoyachovskiy-2.png",
    image3: "bomber-swoyachovskiy-3.jpg",
    image4: "bomber-swoyachovskiy-4.png",
    amountInStock: 10,
  },
  {
    id: 3,
    name: "Thrasher Flame Logo Hoodie", // Возвращено к читабельному формату
    price: 40.0,
    category: "Кофты/Худи",
    image1: "thrasher-flame-logo-hoodie-1.png",
    image2: "thrasher-flame-logo-hoodie-2.png",
    image3: "thrasher-flame-logo-hoodie-3.png",
    image4: "thrasher-flame-logo-hoodie-4.png",
    amountInStock: 10,
  },
  {
    id: 4,
    name: "No Fear Jacket", // Возвращено к читабельному формату
    price: 89.99,
    category: "Куртки/Бомберы",
    image1: "no-fear-jacket-1.png",
    image2: "no-fear-jacket-2.png",
    image3: "no-fear-jacket-3.png",
    image4: "no-fear-jacket-4.png",
    amountInStock: 10,
  },
  {
    id: 5,
    name: "Nike Dunk", // Возвращено к читабельному формату
    price: 120.0,
    category: "Кроссовки",
    image1: "nike-dunk-1.png",
    image2: "nike-dunk-2.png",
    image3: "nike-dunk-3.png",
    image4: "nike-dunk-4.png",
    amountInStock: 10,
  },
  {
    id: 6,
    name: "Vans Vintage Shoes", // Возвращено к читабельному формату
    price: 75.0,
    category: "Кроссовки",
    image1: "vans-vintage-shoes-1.png",
    image2: "vans-vintage-shoes-2.png",
    image3: "vans-vintage-shoes-3.png",
    image4: "vans-vintage-shoes-4.png",
    amountInStock: 10,
  },
  {
    id: 7,
    name: "Vintage Osiris Shoes", // Возвращено к читабельному формату
    price: 95.0,
    category: "Кроссовки",
    image1: "vintage-osiris-shoes-1.png",
    image2: "vintage-osiris-shoes-2.png",
    image3: "vintage-osiris-shoes-3.png",
    image4: "vintage-osiris-shoes-4.png",
    amountInStock: 10,
  },
  {
    id: 8,
    name: "Etnies T-shirt", // Возвращено к читабельному формату
    price: 25.0,
    category: "Футболки/Поло",
    image1: "etnies-t-shirt-1.png",
    image2: "etnies-t-shirt-2.png",
    image3: "etnies-t-shirt-3.png",
    image4: "etnies-t-shirt-4.png",
    amountInStock: 10,
  },
  {
    id: 9,
    name: "Nn Rap Shorts", // Возвращено к читабельному формату
    price: 29.99,
    category: "Шорты",
    image1: "nn-rap-shorts-1.png",
    image2: "nn-rap-shorts-2.png",
    image3: "nn-rap-shorts-3.png",
    image4: "nn-rap-shorts-4.png",
    amountInStock: 10,
  },
  {
    id: 10,
    name: "Carhartt Long Sleeve", // Возвращено к читабельному формату
    price: 35.0,
    category: "Лонгсливы",
    image1: "carhartt-longsleeve-1.png",
    image2: "carhartt-longsleeve-2.png",
    image3: "carhartt-longsleeve-3.png",
    image4: "carhartt-longsleeve-4.png",
    amountInStock: 10,
  },
  {
    id: 11,
    name: "Yeezy Gap By Balenciaga Long Sleeve", // Возвращено к читабельному формату
    price: 180.0,
    category: "Лонгсливы",
    image1: "yeezy-gap-by-balenciaga-long-sleeve-1.png",
    image2: "yeezy-gap-by-balenciaga-long-sleeve-2.png",
    image3: "yeezy-gap-by-balenciaga-long-sleeve-3.png",
    image4: "yeezy-gap-by-balenciaga-long-sleeve-4.png",
    amountInStock: 10,
  },
  {
    id: 12,
    name: "Salomon Xt-6 Lab", // Возвращено к читабельному формату
    price: 150.0,
    category: "Кроссовки",
    image1: "salomon-xt-6-lab-1.png",
    image2: "salomon-xt-6-lab-2.png",
    image3: "salomon-xt-6-lab-3.png",
    image4: "salomon-xt-6-lab-4.png",
    amountInStock: 10,
  },
  {
    id: 13,
    name: "Nike Air Jordan 4 Retro Dunk From Above (GS)", // Возвращено к читабельному формату
    price: 150.0,
    category: "Кроссовки",
    image1: "nike-air-jordan-4-retro-dunk-from-above-gs-1.png",
    image2: "nike-air-jordan-4-retro-dunk-from-above-gs-2.png",
    image3: "nike-air-jordan-4-retro-dunk-from-above-gs-3.png",
    image4: "nike-air-jordan-4-retro-dunk-from-above-gs-4.png",
    amountInStock: 10,
  },
];

// =================================================================
// 4.5. ФУНКЦИИ ДЛЯ ИЗОБРАЖЕНИЙ И ТРАНСФОРМАЦИИ
// =================================================================

const getImageUrl = (filename) => {
  if (!filename) return "";

  // 1. Убираем пробелы по краям
  let publicId = filename.trim();

  // 2. ОЧИЩАЕМ:
  publicId = publicId.replace(/\.[a-z]{1,5}|[^a-z0-9-_]/gi, "");

  // 3. Убираем оставшиеся пробелы
  publicId = publicId.trim();

  // Public ID теперь должен быть гарантированно чистым
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${CLOUDINARY_FOLDER}/${publicId}`;
};

// Хелпер: преобразует продукт из формата БД (image1, image2) в формат Фронтенда (images: [])
const transformProduct = (product) => {
  // Преобразуем объект Mongoose/Static в чистый объект
  const p = product.toObject ? product.toObject() : product;

  // Создаем массив URL-адресов, используя имена файлов из БД
  const images = [p.image1, p.image2, p.image3, p.image4]
    .filter((img) => img) // Удаляем пустые
    .map((filename) => getImageUrl(filename));

  // Создаем новый объект без старых полей image1-4, но с новым полем images
  const { image1, image2, image3, image4, ...rest } = p;

  return {
    ...rest,
    images: images, // Массив с полными URL-адресами
  };
};

// =================================================================
// 5. API ЭНДПОИНТЫ (Упорядоченные и исправленные)
// =================================================================

// 5.1. Роут для ВСЕХ товаров + ПОИСК (?search=...)
app.get("/api/products", async (req, res) => {
  const searchQuery = req.query.search;

  // НОВОЕ: Читаем лимит (для живого поиска)
  const limit = req.query.limit ? parseInt(req.query.limit) : 0;

  if (!isDBConnected) {
    // Режим заглушки: фильтруем и трансформируем статические данные
    let products = allProducts;

    if (searchQuery) {
      const queryLower = searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(queryLower) ||
          p.category.toLowerCase().includes(queryLower)
      );
    }
    // НОВОЕ для заглушки: Применяем лимит и сортируем (на случай, если БД отключена)
    if (limit > 0) {
      products = products
        .sort((a, b) => a.name.localeCompare(b.name))
        .slice(0, limit);
    }
    // Применяем трансформацию URL-ов
    return res.json(products.map(transformProduct));
  }

  try {
    let query = {};
    if (searchQuery) {
      const regex = new RegExp(searchQuery, "i");
      query = {
        $or: [{ name: { $regex: regex } }, { category: { $regex: regex } }],
      };
    }

    // Инициализируем запрос Mongoose
    let productsQuery = Product.find(query);

    // 2. Добавляем сортировку и лимит для быстрых подсказок
    productsQuery = productsQuery.sort({ name: 1 }); // Сортируем по имени
    if (limit > 0) {
      productsQuery = productsQuery.limit(limit); // Применяем лимит
    }

    // Выполняем запрос
    const products = await productsQuery.exec();

    // Применяем трансформацию URL-ов
    res.json(products.map(transformProduct));
  } catch (error) {
    console.error("Ошибка при получении товаров из БД:", error);
    res.status(500).json({ message: "Ошибка сервера при получении товаров" });
  }
});

// 5.2. НОВЫЙ РОУТ: Получение товаров по КАТЕГОРИИ (идет перед ID, чтобы не конфликтовать)
app.get("/api/products/:categoryName", async (req, res, next) => {
  const categoryName = req.params.categoryName;

  // Преобразование фронтенд-запроса в реальное имя категории из БД (например, 'shoes' -> 'Кроссовки')
  let actualCategory = categoryName;

  if (categoryName.toLowerCase() === "shoes") {
    actualCategory = "Кроссовки";
  }
  // Добавьте сюда другие преобразования по мере необходимости
  // else if (categoryName.toLowerCase() === 'hoodies') {
  //     actualCategory = 'Кофты/Худи';
  // }

  // Проверяем, является ли параметр числом. Если да, то это ID, и мы должны пропустить его.
  // Если parseInt возвращает число, мы должны пропустить этот роут,
  // чтобы он перешел к следующему (роуту 5.3 для ID).
  if (!isNaN(parseInt(categoryName))) {
    // Вызываем next(), чтобы перейти к следующему роуту, который имеет такой же шаблон (/api/products/:id)
    return next();
  }

  if (!isDBConnected) {
    // Режим заглушки
    const products = allProducts.filter((p) =>
      p.category.toLowerCase().includes(actualCategory.toLowerCase())
    );
    return res.json(products.map(transformProduct));
  }

  try {
    const regex = new RegExp(actualCategory, "i");
    // Ищем в БД, используя реальное имя категории
    const products = await Product.find({ category: { $regex: regex } });

    res.json(products.map(transformProduct));
  } catch (error) {
    console.error("Ошибка при получении товаров по категории:", error);
    res
      .status(500)
      .json({ message: "Ошибка сервера при фильтрации по категории" });
  }
});

// 5.3. Роут для получения одного товара по ID (должен идти последним из роутов с одним параметром)
app.get("/api/products/:id", async (req, res) => {
  const idParam = req.params.id;
  // Проверяем, действительно ли параметр является числом
  const productId = parseInt(idParam);

  // Так как мы уже проверили на isNaN в роуте 5.2 и вызвали next(),
  // здесь мы должны быть уверены, что это число.

  // Но оставляем эту проверку на случай прямого запроса
  if (isNaN(productId)) {
    // Это не ID, и не категория (поскольку категория должна быть обработана выше),
    // поэтому это 404.
    return res
      .status(404)
      .json({ message: "Товар не найден или неверный ID формат" });
  }

  if (!isDBConnected) {
    // Режим заглушки (раскомментировал вашу старую логику, если она нужна)
    const product = allProducts.find((p) => p.id === productId);
    return product
      ? res.json(transformProduct(product))
      : res.status(404).json({ message: "Товар не найден (заглушка)" });
  }

  try {
    const product = await Product.findOne({ id: productId });

    if (product) {
      res.json(transformProduct(product));
    } else {
      res.status(404).json({ message: "Товар не найден" });
    }
  } catch (error) {
    console.error("Ошибка при поиске товара по ID:", error);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// =================================================================
// 6. ЗАПУСК СЕРВЕРА
// =================================================================

// ДОПОЛНИТЕЛЬНО: СКРИПТ ДЛЯ ИМПОРТА ДАННЫХ В БД (ОДНОРАЗОВО)
async function importProductsToDB() {
  if (!isDBConnected) {
    return;
  }
  // Проверяем, есть ли уже товары
  const existingCount = await Product.countDocuments();
  if (existingCount > 0) {
    console.log(`В базе уже есть ${existingCount} товаров. Импорт пропущен.`);
    return;
  }

  try {
    console.log("База пуста. Начинаю импорт товаров...");
    const result = await Product.insertMany(allProducts);
    console.log(`Успешно добавлено ${result.length} новых товаров.`);
  } catch (err) {
    if (err.writeErrors) {
      console.warn(
        `Обнаружены существующие товары. Добавлено ${err.result.nInserted} новых товаров.`
      );
    } else {
      console.error("Критическая ошибка при импорте данных:", err);
    }
  }
}

// Функция для запуска сервера после подключения к БД
const startServer = async () => {
  isDBConnected = await connectDB();

  // Запускаем импорт данных только после успешного подключения
  if (isDBConnected) {
    await importProductsToDB();
  }

  app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
    if (!isDBConnected) {
      console.log("!!! РАБОТА В ТЕСТОВОМ РЕЖИМЕ (без БД) !!!");
    }
  });
};

startServer();
