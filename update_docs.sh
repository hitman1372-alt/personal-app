#!/bin/bash
# اسکریپت بروزرسانی خودکار برای GitHub Pages

VERSION=$1
DESCRIPTION=$2

if [ -z "$VERSION" ] || [ -z "$DESCRIPTION" ]; then
  echo "❌ استفاده: ./update_docs.sh 1.10.22 'توضیحات تغییرات'"
  exit 1
fi

# محاسبه versionCode
PREV_VERSION=$(cat docs/version.json | grep -oP '"versionCode":\s*\K\d+')
NEW_VERSION=$((PREV_VERSION + 1))

echo "📦 نسخه قبلی: $PREV_VERSION"
echo "🆕 نسخه جدید: $NEW_VERSION ($VERSION)"

# کپی HTML جدید
if [ -f "personal_v$VERSION.html" ]; then
  cp "personal_v$VERSION.html" docs/app.html
  echo "✅ HTML کپی شد"
else
  echo "❌ فایل personal_v$VERSION.html یافت نشد!"
  exit 1
fi

# بروزرسانی version.json
DATE=$(date +%Y-%m-%d)
cat > docs/version.json <<EOF
{
  "versionCode": $NEW_VERSION,
  "versionName": "$VERSION",
  "description": "$DESCRIPTION",
  "releaseDate": "$DATE",
  "updateUrl": "https://YOUR_USERNAME.github.io/YOUR_REPO/app.html"
}
EOF

echo "✅ version.json بروز شد"

# Git commit & push
git add docs/
git commit -m "v$VERSION: $DESCRIPTION"
git push

echo "🎉 تمام! نسخه $VERSION در GitHub Pages منتشر شد"
