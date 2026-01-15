#!/bin/bash
# Wine Finder 배포 스크립트

# 서버 정보
SERVER="ubuntu@ec2-3-35-23-48.ap-northeast-2.compute.amazonaws.com"
KEY_PATH="C:\Users\neosd\Project\ssh_key\Cilinus-Def.pem"
DEPLOY_PATH="/var/www/wine-finder"

echo "=== Wine Finder 배포 시작 ==="

# 1. 서버에 디렉토리 생성 및 nginx 설치
echo "[1/4] 서버 환경 설정 중..."
ssh -i "$KEY_PATH" $SERVER << 'EOF'
    # nginx 설치 (이미 설치되어 있으면 스킵)
    if ! command -v nginx &> /dev/null; then
        echo "nginx 설치 중..."
        sudo apt update
        sudo apt install -y nginx
    fi

    # 배포 디렉토리 생성
    sudo mkdir -p /var/www/wine-finder
    sudo chown -R ubuntu:ubuntu /var/www/wine-finder

    echo "서버 환경 설정 완료"
EOF

# 2. 빌드 파일 업로드
echo "[2/4] 빌드 파일 업로드 중..."
scp -i "$KEY_PATH" -r ./dist/* $SERVER:/var/www/wine-finder/

# 3. nginx 설정
echo "[3/4] nginx 설정 중..."
ssh -i "$KEY_PATH" $SERVER << 'EOF'
    # nginx 설정 파일 생성
    sudo tee /etc/nginx/sites-available/wine-finder > /dev/null << 'NGINX'
server {
    listen 80;
    server_name _;

    root /var/www/wine-finder;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 캐시 설정
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # gzip 압축
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
NGINX

    # 기존 default 비활성화 및 wine-finder 활성화
    sudo rm -f /etc/nginx/sites-enabled/default
    sudo ln -sf /etc/nginx/sites-available/wine-finder /etc/nginx/sites-enabled/

    # nginx 설정 테스트 및 재시작
    sudo nginx -t && sudo systemctl restart nginx

    echo "nginx 설정 완료"
EOF

# 4. 완료
echo "[4/4] 배포 완료!"
echo ""
echo "=========================================="
echo "Wine Finder 배포 완료!"
echo "접속 URL: http://ec2-3-35-23-48.ap-northeast-2.compute.amazonaws.com"
echo "=========================================="
