# حل مشكلة صلاحيات Firebase 🔧

## المشكلة:
```
Error saving product: Missing or insufficient permissions.
```

## الحلول:

### 1. تحديث قواعد Firestore (الأولوية الأولى)

اذهب إلى **Firebase Console** → **Firestore Database** → **Rules** واستبدل القواعد الحالية بـ:

#### **للاختبار والتطوير (مفتوح):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

#### **للإنتاج (آمن):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own user documents
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow authenticated users to read all collections
    match /{collection}/{document} {
      allow read: if request.auth != null;
    }
    
    // Allow admin users to write to specific collections
    match /products/{document} {
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    match /slider/{document} {
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
    
    match /ads/{document} {
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
```

### 2. تشخيص المشكلة

في صفحة الدخول، اضغط على الأزرار التالية:

1. **"Check Permissions"** - لفحص حالة المستخدم
2. **"Test Firestore"** - لاختبار الوصول لـ Firestore
3. **"Create Temp Admin"** - لإنشاء مستخدم مؤقت
4. **"Use Temp Admin"** - لاستخدام المستخدم المؤقت

### 3. إنشاء مستخدم أدمن

#### **الطريقة الأولى:**
1. اضغط **"Create Admin User"**
2. سجل دخول بـ: `admin@shoppro.com` / `admin123`

#### **الطريقة الثانية:**
1. اضغط **"Create Temp Admin"**
2. اضغط **"Use Temp Admin"**
3. اضغط **"Sign In"**

#### **الطريقة الثالثة (للاختبار السريع):**
1. اضغط **"Direct Access"**
2. ستنتقل مباشرة للداش بورد

### 4. التحقق من البيانات

في الداش بورد:
1. اضغط **"Initialize Sample Data"**
2. تحقق من ظهور المنتجات
3. جرب إضافة منتج جديد

### 5. استكشاف الأخطاء

#### **إذا لم تعمل القواعد المفتوحة:**
1. تأكد من حفظ القواعد في Firebase Console
2. انتظر 1-2 دقيقة لتطبيق التغييرات
3. أعد تحميل الصفحة

#### **إذا لم يعمل المستخدم المؤقت:**
1. اضغط **"Create Temp Admin"** مرة أخرى
2. تحقق من وحدة تحكم المتصفح للأخطاء
3. تأكد من اتصال الإنترنت

#### **إذا فشل اختبار Firestore:**
1. تحقق من إعدادات Firebase في `src/firebase/config.js`
2. تأكد من تفعيل Firestore في Firebase Console
3. تحقق من قواعد الأمان

### 6. قواعد الأمان الموصى بها

#### **للاختبار:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

#### **للإنتاج:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /{collection}/{document} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

### 7. خطوات التحقق

1. ✅ تحديث قواعد Firestore
2. ✅ إنشاء مستخدم أدمن
3. ✅ تسجيل الدخول
4. ✅ الوصول للداش بورد
5. ✅ تهيئة البيانات
6. ✅ إضافة منتج جديد

### 8. إذا استمرت المشكلة

1. تحقق من وحدة تحكم المتصفح (F12)
2. تأكد من رسائل الخطأ
3. تحقق من إعدادات Firebase
4. تأكد من تفعيل Firestore في المشروع

**بعد تطبيق هذه الحلول، يجب أن تعمل عمليات CRUD بشكل صحيح!** 🎉
