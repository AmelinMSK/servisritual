export const SERVICES = [
  { id: 'full', icon: '✦', title: 'Организация похорон', description: 'Полное сопровождение от оформления документов до проведения церемонии прощания. Все хлопоты берём на себя.', priceFrom: 25000 },
  { id: 'cremation', icon: '◈', title: 'Кремация', description: 'Организация кремации со всеми необходимыми документами. Выбор урны и места хранения праха.', priceFrom: 18000 },
  { id: 'transport', icon: '◎', title: 'Транспортировка', description: 'Перевозка тела по Москве, Московской области и межгород. Специализированный транспорт.', priceFrom: 5000 },
  { id: 'documents', icon: '❖', title: 'Оформление документов', description: 'Получение свидетельства о смерти, справок для захоронения. Опыт работы с документами военных и ветеранов.', priceFrom: 3000 },
  { id: 'military', icon: '★', title: 'Похороны военных и ветеранов', description: 'Специализация на организации похорон военных, сотрудников МВД и ветеранов. Полное оформление льгот и компенсаций.', priceFrom: 0 },
  { id: 'memorial', icon: '◇', title: 'Поминальный обед', description: 'Организация поминальных обедов в кафе и ресторанах Москвы. Подбор подходящего зала и меню.', priceFrom: 15000 },
]

export const CALCULATOR_ITEMS = [
  { id: 'burial_ground', label: 'Погребение в землю', price: 10000, group: 'Вид захоронения', type: 'radio', groupId: 'burial' },
  { id: 'burial_cremation', label: 'Кремация', price: 18000, group: 'Вид захоронения', type: 'radio', groupId: 'burial' },
  { id: 'coffin_std', label: 'Гроб стандарт', price: 12000, group: 'Гроб', type: 'radio', groupId: 'coffin' },
  { id: 'coffin_mid', label: 'Гроб комфорт', price: 25000, group: 'Гроб', type: 'radio', groupId: 'coffin' },
  { id: 'coffin_prem', label: 'Гроб премиум', price: 45000, group: 'Гроб', type: 'radio', groupId: 'coffin' },
  { id: 'transport_city', label: 'Транспорт по Москве', price: 5000, group: 'Транспорт', type: 'checkbox', groupId: null },
  { id: 'transport_region', label: 'Транспорт за МКАД', price: 12000, group: 'Транспорт', type: 'checkbox', groupId: null },
  { id: 'grave', label: 'Рытьё могилы', price: 10000, group: 'Захоронение', type: 'checkbox', groupId: null },
  { id: 'ceremony', label: 'Проведение церемонии', price: 8000, group: 'Церемония', type: 'checkbox', groupId: null },
  { id: 'music', label: 'Живая музыка', price: 12000, group: 'Церемония', type: 'checkbox', groupId: null },
  { id: 'wreath', label: 'Венок еловый', price: 2500, group: 'Атрибуты', type: 'checkbox', groupId: null },
  { id: 'flowers', label: 'Венок цветочный', price: 5000, group: 'Атрибуты', type: 'checkbox', groupId: null },
  { id: 'meal_10', label: 'Поминальный обед (10 чел)', price: 15000, group: 'Поминки', type: 'checkbox', groupId: null },
  { id: 'documents', label: 'Оформление документов', price: 3000, group: 'Документы', type: 'checkbox', groupId: null },
]
