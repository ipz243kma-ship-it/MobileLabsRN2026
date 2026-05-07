export const generateNews = (start = 1, count = 20) => {
  return Array.from({ length: count }, (_, index) => {
    const id = start + index;

    return {
      id: id.toString(),
      title: `Новина №${id}`,
      description: `Це короткий опис новини №${id}. Тут демонструється робота FlatList, передача параметрів та оптимізація списку.`,
      image: `https://picsum.photos/300/200?random=${id}`,
    };
  });
};