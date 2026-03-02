FROM ubuntu:24.04

RUN apt-get update && apt-get install -y \
    xfce4 xfce4-goodies \
    tigervnc-standalone-server \
    novnc websockify \
    nodejs npm \
    curl wget git \
    && apt-get clean

COPY server/ /opt/agentb-desktop/
COPY xfce-config/ /etc/xdg/xfce4/
COPY branding/ /usr/share/agentb/

WORKDIR /opt/agentb-desktop
RUN npm install

EXPOSE 5900 6080 8090
CMD ["node", "server.js"]
