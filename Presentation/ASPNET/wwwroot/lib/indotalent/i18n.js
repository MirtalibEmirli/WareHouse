/*
 * Lightweight client-side i18n helper for hardcoded text inside *.cshtml.js
 * (Vue templates, SweetAlert messages, validation text, button labels).
 *
 * The active culture is provided by the server via:
 *     <html data-culture="az-AZ"> (or a global: window.APP_CULTURE)
 * which is rendered from CultureInfo.CurrentUICulture in the Razor layout.
 *
 * Usage inside any *.cshtml.js:
 *     i18n.t('emailConfirm.successTitle')
 *
 * Default language is Azerbaijani ('az'). To add a new language later,
 * add a block under `dictionaries` with the matching 2-letter key and add
 * the culture to FrontEndConfiguration.SupportedCultures + a .resx file.
 */
(function (window) {
    'use strict';

    const dictionaries = {
        az: {
            common: {
                redirecting: 'Yönləndirilirsiniz...',
                tryAgain: 'Yenidən cəhd et',
                checkData: 'Zəhmət olmasa məlumatlarınızı yoxlayın.',
                success: 'Uğurlu',
                error: 'Xəta',
                pleaseWait: 'Zəhmət olmasa gözləyin...',
                errorTitle: 'Xəta baş verdi',
                pleaseTryAgain: 'Zəhmət olmasa yenidən cəhd edin.',
                ok: 'OK',
                currency: 'Valyuta: '
            },
            emailConfirm: {
                successTitle: 'Email təsdiqi uğurlu oldu',
                failedTitle: 'Email təsdiqi alınmadı',
                missing: 'URL sorğusunda email və ya kod çatışmır.'
            },
            login: {
                successTitle: 'Uğurla daxil oldunuz',
                failedTitle: 'Daxil olmaq alınmadı',
                emailRequired: 'Email tələb olunur.',
                invalidEmail: 'Düzgün email ünvanı daxil edin.',
                passwordRequired: 'Şifrə tələb olunur.',
                passwordMin: 'Şifrə ən azı 6 simvol olmalıdır.',
                invalidCredentials: 'Zəhmət olmasa məlumatlarınızı yoxlayın.'
            },
            menu: {
                'Dashboards': 'İdarə panelləri',
                'Default': 'Standart',
                'Sales': 'Satış',
                'Customer Group': 'Müştəri qrupu',
                'Customer Category': 'Müştəri kateqoriyası',
                'Customer': 'Müştəri',
                'Customer Contact': 'Müştəri əlaqəsi',
                'Sales Order': 'Satış sifarişi',
                'Sales Report': 'Satış hesabatı',
                'Purchase': 'Alış',
                'Vendor Group': 'Təchizatçı qrupu',
                'Vendor Category': 'Təchizatçı kateqoriyası',
                'Vendor': 'Təchizatçı',
                'Vendor Contact': 'Təchizatçı əlaqəsi',
                'Purchase Order': 'Alış sifarişi',
                'Purchase Report': 'Alış hesabatı',
                'Inventory': 'Anbar',
                'Unit Measure': 'Ölçü vahidi',
                'Product Group': 'Məhsul qrupu',
                'Product': 'Məhsul',
                'Warehouse': 'Anbar',
                'Delivery Order': 'Çatdırılma sifarişi',
                'Sales Return': 'Satış qaytarması',
                'Goods Receive': 'Mal qəbulu',
                'Purchase Return': 'Alış qaytarması',
                'Transfer Out': 'Transfer (çıxış)',
                'Transfer In': 'Transfer (giriş)',
                'Positive Adjustment': 'Müsbət düzəliş',
                'Negative Adjustment': 'Mənfi düzəliş',
                'Scrapping': 'Silinmə',
                'Stock Count': 'Anbar sayımı',
                'Transaction Report': 'Əməliyyat hesabatı',
                'Stock Report': 'Anbar hesabatı',
                'Movement Reports': 'Hərəkət hesabatları',
                'Utilities': 'Alətlər',
                'Todo': 'Tapşırıq',
                'Todo Item': 'Tapşırıq elementi',
                'Membership': 'Üzvlük',
                'Users': 'İstifadəçilər',
                'Roles': 'Rollar',
                'Profiles': 'Profillər',
                'My Profile': 'Mənim profilim',
                'Settings': 'Tənzimləmələr',
                'My Company': 'Mənim şirkətim',
                'Tax': 'Vergi',
                'Number Sequence': 'Nömrə ardıcıllığı'
            },
            grid: {
                quantity: 'Miqdar',
                orderDate: 'Sifariş tarixi',
                number: '#Nömrə',
                product: 'Məhsul',
                total: 'Cəm',
                date: 'Tarix',
                warehouse: 'Anbar',
                numberPlain: 'Nömrə',
                movement: 'Hərəkət',
                moduleName: 'Modul adı',
                moduleCode: 'Modul kodu',
                moduleNumber: 'Modul nömrəsi',
                warehouseFrom: 'Anbardan',
                warehouseTo: 'Anbara'
            },
            dashboard: {
                salesByCustomerGroup: 'Müştəri qrupuna görə satış',
                purchaseByVendorGroup: 'Təchizatçı qrupuna görə alış',
                salesByCustomerCategory: 'Müştəri kateqoriyasına görə satış',
                purchaseByVendorCategory: 'Təchizatçı kateqoriyasına görə alış',
                stockByWarehouse: 'Anbara görə qalıq'
            }
        },
        en: {
            common: {
                redirecting: 'You are being redirected...',
                tryAgain: 'Try Again',
                checkData: 'Please check your data.',
                success: 'Success',
                error: 'Error',
                pleaseWait: 'Please wait...',
                errorTitle: 'An Error Occurred',
                pleaseTryAgain: 'Please try again.',
                ok: 'OK',
                currency: 'Currency: '
            },
            emailConfirm: {
                successTitle: 'Email Confirmation Successful',
                failedTitle: 'Email Confirmation Failed',
                missing: 'Email or code is missing in the URL query string.'
            },
            login: {
                successTitle: 'Login Successful',
                failedTitle: 'Login Failed',
                emailRequired: 'Email is required.',
                invalidEmail: 'Please enter a valid email address.',
                passwordRequired: 'Password is required.',
                passwordMin: 'Password must be at least 6 characters.',
                invalidCredentials: 'Please check your credentials.'
            },
            menu: {
                'Dashboards': 'Dashboards',
                'Default': 'Default',
                'Sales': 'Sales',
                'Customer Group': 'Customer Group',
                'Customer Category': 'Customer Category',
                'Customer': 'Customer',
                'Customer Contact': 'Customer Contact',
                'Sales Order': 'Sales Order',
                'Sales Report': 'Sales Report',
                'Purchase': 'Purchase',
                'Vendor Group': 'Vendor Group',
                'Vendor Category': 'Vendor Category',
                'Vendor': 'Vendor',
                'Vendor Contact': 'Vendor Contact',
                'Purchase Order': 'Purchase Order',
                'Purchase Report': 'Purchase Report',
                'Inventory': 'Inventory',
                'Unit Measure': 'Unit Measure',
                'Product Group': 'Product Group',
                'Product': 'Product',
                'Warehouse': 'Warehouse',
                'Delivery Order': 'Delivery Order',
                'Sales Return': 'Sales Return',
                'Goods Receive': 'Goods Receive',
                'Purchase Return': 'Purchase Return',
                'Transfer Out': 'Transfer Out',
                'Transfer In': 'Transfer In',
                'Positive Adjustment': 'Positive Adjustment',
                'Negative Adjustment': 'Negative Adjustment',
                'Scrapping': 'Scrapping',
                'Stock Count': 'Stock Count',
                'Transaction Report': 'Transaction Report',
                'Stock Report': 'Stock Report',
                'Movement Reports': 'Movement Reports',
                'Utilities': 'Utilities',
                'Todo': 'Todo',
                'Todo Item': 'Todo Item',
                'Membership': 'Membership',
                'Users': 'Users',
                'Roles': 'Roles',
                'Profiles': 'Profiles',
                'My Profile': 'My Profile',
                'Settings': 'Settings',
                'My Company': 'My Company',
                'Tax': 'Tax',
                'Number Sequence': 'Number Sequence'
            },
            grid: {
                quantity: 'Quantity',
                orderDate: 'Order Date',
                number: '#Number',
                product: 'Product',
                total: 'Total',
                date: 'Date',
                warehouse: 'Warehouse',
                numberPlain: 'Number',
                movement: 'Movement',
                moduleName: 'Module Name',
                moduleCode: 'Module Code',
                moduleNumber: 'Module Number',
                warehouseFrom: 'Warehouse From',
                warehouseTo: 'Warehouse To'
            },
            dashboard: {
                salesByCustomerGroup: 'Sales by Customer Group',
                purchaseByVendorGroup: 'Purchase by Vendor Group',
                salesByCustomerCategory: 'Sales by Customer Category',
                purchaseByVendorCategory: 'Purchase by Vendor Category',
                stockByWarehouse: 'Stock by Warehouse'
            }
        },
        ru: {
            common: {
                redirecting: 'Выполняется перенаправление...',
                tryAgain: 'Повторить',
                checkData: 'Пожалуйста, проверьте данные.',
                success: 'Успешно',
                error: 'Ошибка',
                pleaseWait: 'Пожалуйста, подождите...',
                errorTitle: 'Произошла ошибка',
                pleaseTryAgain: 'Пожалуйста, попробуйте снова.',
                ok: 'OK',
                currency: 'Валюта: '
            },
            emailConfirm: {
                successTitle: 'Подтверждение эл. почты выполнено',
                failedTitle: 'Не удалось подтвердить эл. почту',
                missing: 'В строке запроса отсутствует эл. почта или код.'
            },
            login: {
                successTitle: 'Вход выполнен',
                failedTitle: 'Не удалось войти',
                emailRequired: 'Укажите эл. почту.',
                invalidEmail: 'Введите корректный адрес эл. почты.',
                passwordRequired: 'Укажите пароль.',
                passwordMin: 'Пароль должен содержать не менее 6 символов.',
                invalidCredentials: 'Пожалуйста, проверьте свои данные.'
            },
            menu: {
                'Dashboards': 'Панели',
                'Default': 'По умолчанию',
                'Sales': 'Продажи',
                'Customer Group': 'Группа клиентов',
                'Customer Category': 'Категория клиентов',
                'Customer': 'Клиент',
                'Customer Contact': 'Контакт клиента',
                'Sales Order': 'Заказ на продажу',
                'Sales Report': 'Отчёт о продажах',
                'Purchase': 'Закупки',
                'Vendor Group': 'Группа поставщиков',
                'Vendor Category': 'Категория поставщиков',
                'Vendor': 'Поставщик',
                'Vendor Contact': 'Контакт поставщика',
                'Purchase Order': 'Заказ на закупку',
                'Purchase Report': 'Отчёт о закупках',
                'Inventory': 'Склад',
                'Unit Measure': 'Единица измерения',
                'Product Group': 'Группа товаров',
                'Product': 'Товар',
                'Warehouse': 'Склад',
                'Delivery Order': 'Заказ на доставку',
                'Sales Return': 'Возврат продажи',
                'Goods Receive': 'Приём товаров',
                'Purchase Return': 'Возврат закупки',
                'Transfer Out': 'Перемещение (исход.)',
                'Transfer In': 'Перемещение (вход.)',
                'Positive Adjustment': 'Положительная корректировка',
                'Negative Adjustment': 'Отрицательная корректировка',
                'Scrapping': 'Списание',
                'Stock Count': 'Инвентаризация',
                'Transaction Report': 'Отчёт по операциям',
                'Stock Report': 'Отчёт по складу',
                'Movement Reports': 'Отчёты по движению',
                'Utilities': 'Утилиты',
                'Todo': 'Задача',
                'Todo Item': 'Элемент задачи',
                'Membership': 'Участники',
                'Users': 'Пользователи',
                'Roles': 'Роли',
                'Profiles': 'Профили',
                'My Profile': 'Мой профиль',
                'Settings': 'Настройки',
                'My Company': 'Моя компания',
                'Tax': 'Налог',
                'Number Sequence': 'Нумерация'
            },
            grid: {
                quantity: 'Количество',
                orderDate: 'Дата заказа',
                number: '#Номер',
                product: 'Товар',
                total: 'Итого',
                date: 'Дата',
                warehouse: 'Склад',
                numberPlain: 'Номер',
                movement: 'Движение',
                moduleName: 'Название модуля',
                moduleCode: 'Код модуля',
                moduleNumber: 'Номер модуля',
                warehouseFrom: 'Склад-источник',
                warehouseTo: 'Склад-получатель'
            },
            dashboard: {
                salesByCustomerGroup: 'Продажи по группам клиентов',
                purchaseByVendorGroup: 'Закупки по группам поставщиков',
                salesByCustomerCategory: 'Продажи по категориям клиентов',
                purchaseByVendorCategory: 'Закупки по категориям поставщиков',
                stockByWarehouse: 'Остатки по складам'
            }
        }
    };

    const DEFAULT_LANG = 'az';

    function resolveLang() {
        const raw = (window.APP_CULTURE ||
            (document.documentElement && document.documentElement.getAttribute('data-culture')) ||
            DEFAULT_LANG).toString();
        const lang = raw.split('-')[0].toLowerCase();
        return dictionaries[lang] ? lang : DEFAULT_LANG;
    }

    function t(key) {
        const lang = resolveLang();
        const segments = key.split('.');

        const lookup = (dict) => segments.reduce(
            (acc, seg) => (acc && acc[seg] !== undefined ? acc[seg] : undefined),
            dict);

        let value = lookup(dictionaries[lang]);
        if (value === undefined) {
            value = lookup(dictionaries[DEFAULT_LANG]); // fallback to default language
        }
        return value !== undefined ? value : key; // last resort: return the key
    }

    // Translate a sidebar menu item name (keyed by its original English name).
    // Falls back to the original name when no translation exists, so newly
    // added menu items never render blank.
    function translateMenu(name) {
        if (!name) { return name; }
        const lang = resolveLang();
        const dict = (dictionaries[lang] && dictionaries[lang].menu) || {};
        if (dict[name] !== undefined) { return dict[name]; }
        const def = (dictionaries[DEFAULT_LANG] && dictionaries[DEFAULT_LANG].menu) || {};
        return def[name] !== undefined ? def[name] : name;
    }

    // Persist the chosen culture in the ASP.NET Core localization cookie and
    // reload so the server re-renders every page (Razor + menu) in that culture.
    // The cookie is read by CookieRequestCultureProvider on the next request.
    function setCulture(culture) {
        const value = 'c=' + culture + '|uic=' + culture;
        const oneYear = 60 * 60 * 24 * 365;
        document.cookie = '.AspNetCore.Culture=' + value + '; path=/; max-age=' + oneYear;
        window.location.reload();
    }

    window.i18n = {
        t: t,
        translateMenu: translateMenu,
        lang: resolveLang,
        setCulture: setCulture
    };
})(window);
