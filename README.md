# 📍 Meu GPS

Aplicação web desenvolvida com React que utiliza a **Geolocation API** do navegador para identificar a localização atual do usuário e apresentá-la em um mapa interativo.

O projeto permite visualizar coordenadas geográficas, precisão da localização e cidade identificada, proporcionando uma interface simples e intuitiva para acompanhar sua posição.

## ✨ Funcionalidades

- **Obter localização:** identifica a posição atual utilizando a Geolocation API.
- **Mapa interativo:** exibe a localização em um mapa do OpenStreetMap.
- **Marcador de posição:** indica visualmente onde o usuário está.
- **Círculo de precisão:** representa a margem de precisão informada pelo navegador.
- **Coordenadas geográficas:** exibe latitude e longitude.
- **Identificação da cidade:** utiliza geocodificação reversa para identificar a cidade a partir das coordenadas.
- **Controles do mapa:** permite aumentar e diminuir o zoom e centralizar a localização.
- **Atualização de localização:** permite solicitar uma nova posição a qualquer momento.
- **Status do GPS:** apresenta os estados de carregamento, sucesso e erro.

## 🛠️ Tecnologias utilizadas

- **React:** construção da interface e gerenciamento de estados.
- **Vite:** ferramenta de desenvolvimento e build.
- **Tailwind CSS:** estilização da aplicação.
- **Leaflet:** biblioteca de mapas interativos.
- **React Leaflet:** integração do Leaflet com React.
- **Lucide React:** biblioteca de ícones.
- **Geolocation API:** obtenção das coordenadas geográficas do usuário.
- **OpenStreetMap:** fornecimento dos dados do mapa.
- **Nominatim:** serviço utilizado para identificar a cidade a partir das coordenadas.

## 🚀 Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd meu-gps
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite no terminal.

## 📌 Observações

- O navegador precisa ter permissão para acessar a localização do dispositivo.
- A Geolocation API exige um contexto seguro, como HTTPS ou localhost.
- A precisão da localização depende do dispositivo, do navegador e dos serviços de localização disponíveis.
- A identificação da cidade depende da disponibilidade do serviço Nominatim.
- Os dados cartográficos são fornecidos pelo OpenStreetMap.

## 🎯 Objetivo do projeto

O Meu GPS foi desenvolvido como um projeto prático para estudar e aplicar conceitos de desenvolvimento web, integração com APIs do navegador, gerenciamento de estados no React e utilização de bibliotecas de mapas.
