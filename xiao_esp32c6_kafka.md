# Real-time IoT Data Processing Node Powered By Apache Kafka

URL: https://wiki.seeedstudio.com/xiao_esp32c6_kafka/

Our cutting-edge processing node, Kafka-ESP32, combines the power of Apache Kafka and ESP32C6 microcontrollers to deliver an efficient solution for handling IoT data streams. By using the XIAO ESP32C6 with the DHT20 environmental sensor, data is collected and seamlessly sent to Apache Kafka via the ESP32C6. Kafka's high-throughput, low-latency messaging capabilities enable real-time data processing and analysis, while its distributed architecture allows for effortless scalability. Kafka-ESP32 empowers you to develop custom applications and integrations, revolutionizing the way you manage and utilize your IoT assets in today's data-driven landscape.

## Materials Required

This example will introduce the use of XIAO ESP32C6 with Grove DHT20 temperature and humidity sensor to complete the SageMaker task of AWS IoT Core. Below are all the hardware devices needed to complete this routine.

| XIAO ESP32C6 | DHT20 | Extension Board |
| --- | --- | --- |
| ![](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32C6/img/xiaoc6.jpg) | ![](https://files.seeedstudio.com/wiki/Grove-Temperature-Humidity-Sensor/Tem-humidity-sensor1.jpg) | ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/extensionboard.jpg) |
| [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C6-p-5884.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html) | [**Get One Now 🖱️**](https://www.seeedstudio.com/Grove-Shield-for-Seeeduino-XIAO-p-4621.html) |

## Docker Installation

Why use Docker? Because Docker can simulate the environment of multiple computers on a single machine and deploy applications with great ease. Therefore, in this project, we will use Docker to set up the environment and improve efficiency.

### Step 1. Download Docker

According to your computer to download different types of installer. Click [here](https://www.docker.com/products/docker-desktop/) to jump.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/1.png)

> **TIP**: If your computer is **Windows**, please don't install docker until you finish **Step 2**.

### Step 2. Install WSL(Windows Subsystem for Linux)

> **TIP**: This step is for **Windows**. You can skip this step if you computer is Mac or Linux.

1. Run the following code as an administrator.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/3.png)

```bash
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
```

1. Download this tool from [here](https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_x64.msi) and double click to install it.
2. Go to your **Microsoft Store** to search and download linux version you like, here I installed Ubuntu.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/4.png)

1. After installing Linux, you need to open it and set your username and password, and then need to wait a minute to initialize.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/5.png)

1. Run the following instructions to use **WSL**.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/6.png)

1. After installing WSL, now you can double click you docker installer to install it. When you see the following image that means it work.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/2.png)

## Deploy Services

Before we start, I want to introduce every service's function in this project.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/structure.png)

Here is this project directory structure for your reference. I will create those files one by one in the following steps. The position of each files is very important. I strongly recommand you refer this directory structure. Create a **kafka_xiao_project** directory and include those files.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/30.png)

### Step 3. Deploy a Python Server

Because of the lack of performance of the MCU device, it cannot be used directly as a client for kafka. So you need to build a server to do data transit. This step is to build a simple server with python. The XIAO ESP32C6 is mainly to collect enviroment data from DHT20 and send it to the server.

1. First we need to create **app.py** file, which is what server do.

```python
from flask import Flask
from kafka import KafkaProducer, KafkaConsumer

app = Flask(__name__)

@app.route('/favicon.ico')
def favicon():
    return '', 204

@app.route('/<temperature>/<humidity>')
def send_data(temperature, humidity):
    producer = KafkaProducer(bootstrap_servers='kafka:9092')
    data = f'Temperature: {temperature}, Humidity: {humidity}'
    producer.send('my_topic', data.encode('utf-8'))
    return f'Temperature: {temperature}, Humidity: {humidity}'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)
```

1. Create **requirements.txt**, which is dependency library.

```text
flask
kafka-python
```

1. Create **Dockerfile**

```text
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["python", "app.py"]
```

1. After creating that 3 files, then we can build a docker image by running the following code.

```text
docker build -t pyserver .
```

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/9.png)

### Step 4. Deploy Jupyter Notebook

Jupyter Notebook is mainly used for debugging, and it's a very good tool to use. As well as we can use python to operate Kafka.

1. Create **Dockerfile** first.

```text
FROM python:3.9

RUN pip install jupyter

WORKDIR /notebook

EXPOSE 8888

CMD ["jupyter", "notebook", "--ip=0.0.0.0", "--port=8888", "--no-browser", "--allow-root"]
```

1. Build jupyter docker image.

```text
docker build -t jupyter .
```

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/8.png)

### Step 5. Launch Docker Cluster

We can use **docker-compose.yml** to build docker cluster. Each service in docker-compose stands for a independent computer and we use *kafka-net* to connect them each other.

1. So first we need to create **docker-compose.yml**.

```text
services:
  zookeeper:
    container_name: zookeeper
    hostname: zookeeper
    image: docker.io/bitnami/zookeeper
    ports:
      - "2181:2181"
    environment:
      - ALLOW_ANONYMOUS_LOGIN=yes
    networks:
      - kafka-net

  kafka:
    container_name: kafka
    hostname: kafka
    image: docker.io/bitnami/kafka
    ports:
      - "9092:9092"
      - "9093:9093"
    environment:
      - KAFKA_CFG_ZOOKEEPER_CONNECT=zookeeper:2181
      - KAFKA_CFG_BROKER_ID=0
      - ALLOW_PLAINTEXT_LISTENER=yes
      - KAFKA_CFG_LISTENER_SECURITY_PROTOCOL_MAP=INTERNAL:PLAINTEXT,EXTERNAL:PLAINTEXT
      - KAFKA_CFG_LISTENERS=INTERNAL://kafka:9092,EXTERNAL://localhost:9093
      - KAFKA_CFG_ADVERTISED_LISTENERS=INTERNAL://kafka:9092,EXTERNAL://localhost:9093
      - KAFKA_CFG_INTER_BROKER_LISTENER_NAME=INTERNAL
    depends_on:
      - zookeeper
    networks:
      - kafka-net

  jupyter:
    image: jupyter:latest
    depends_on:
      - kafka
    volumes:
      - ./myjupyter:/notebook
    ports:
      - "8888:8888"
    environment:
      - JUPYTER_ENABLE_LAB=yes
    networks:
      - kafka-net

  pyserver:
    image: pyserver:latest
    depends_on:
      - kafka
    volumes:
      - ./myserver/app.py:/app/app.py
    ports:
      - "5001:5001"
    networks:
      - kafka-net

networks:
  kafka-net:
    driver: bridge
```

1. And then we launch this docker cluster by running the following command.

```text
docker-compose up -d
```

> **TIP**: It is possible that the port is occupied, you can change the port from 5001 to 5002 etc, or close the application that occupies the port.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/10.png)

1. In next several operations we are going to test if it works well. First we open software **docker desktop** and click into **pyserver**.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/11.png)

1. Now the server is running on `http://127.0.0.1:5001`. Click this link to open it.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/12.png)

1. And then input two parameter like this format to test if docker cluster is working well.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/13.png)

1. We go inside Kafka to take a look if the data were send Kafka.

```text
docker exec -it kafka bash

cd opt/bitnami/kafka/bin/

kafka-console-consumer.sh --bootstrap-server localhost:9093 --topic my_topic --from-beginning
```

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/14.png)

1. We can try again with different parameter and you can see the data was send to Kafka immediately. Now, Congratulations! You docker cluster is working perfectly.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/15.png)

### Step 7. Test Kafka by Python

> **TIP**: This step is mainly about how to use Python manipulate Kafka. You also can skip this step. No impact on overall project operations.

1. Open docker desktop and click into jupyter.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/16.png)

1. click this link to access jupyter.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/17.png)

1. when you access jupyter successfully, you will see this page.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/18.png)

1. Click the right mouse button and create **New Notebook**, using Python3(ipykernel).

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/19.png)

1. Install kafka-python library by running `pip install kafka-python`.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/21.png)

1. After installing that library, we need to restart jupyter.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/22.png)

1. Now running the following code to send some data to Kafka by Python.

```python
from kafka import KafkaProducer, KafkaConsumer

#initialize producer
producer = KafkaProducer(bootstrap_servers='localhost:9093')
#send message
producer.send('my_topic', b'Hello, Kafka2')
```

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/23.png)

1. Also you can check those data in kafka.

```python
from kafka import KafkaConsumer

# initialize consumer
consumer = KafkaConsumer(
    'my_topic',
    bootstrap_servers='localhost:9093',
    auto_offset_reset='earliest',
    enable_auto_commit=True,
    group_id='group1'
)

# receive data and print
for message in consumer:
    print(f"Received message: {message.value.decode('utf-8')}")
```

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/25.png)

## XIAO ESP32C6 and Apache Kafka

[Kafka](https://kafka.apache.org/) is a distributed streaming platform that enables the real-time processing of data streams at scale. It allows for the publish-subscribe messaging of data between systems, providing fault tolerance, persistence, and high throughput. Kafka is widely used for building real-time data pipelines and streaming applications across various domains.

Now, we are going to use XIAO ESP32C6 and DHT20 temperature and humidity sensor to collect data and send to Kafka in real time.

### Step 8. Collect Data And Send To Apache Kafka

1. Copy the following code to your Arduino IDE.

```cpp
#include <WiFi.h>
#include <HTTPClient.h>

//Change to your wifi name and password here.
const char* ssid = "Maker_2.4G";
const char* password = "15935700";

//Change to your computer IP address and server port here.
const char* serverUrl = "http://192.168.1.175:5001";

void setup() {
  Serial.begin(115200);

  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connecting to WiFi...");
  }

  Serial.println("Connected to WiFi");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    //Create access link
    String url = serverUrl;
    url += "/";
    url += "30.532";  // tempertature
    url += "/";
    url += "60.342";  // humidity

    http.begin(url);

    int httpResponseCode = http.GET();

    //Get http response and print
    if (httpResponseCode == 200) {
      String response = http.getString();
      Serial.println("Server response:");
      Serial.println(response);
    } else {
      Serial.print("HTTP error code: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  } else {
    Serial.println("WiFi disconnected");
  }

  delay(5000);  // access server in every 5s.
}
```

If you don't know what is your computer IP address. You can run `ipconfig` (Windows) or `ifconfig | grep net` (Mac or Linux) to check it.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/26.png)

1. Use Type-C cable connect your computer to C6 and use Grove cable connect XIAO extension board **I2C port** to DHT20 sensor.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/hardware.jpeg)

1. Choose your development board.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/27.png)

1. Upload the code and open serial monitor.

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/28.png)

1. Open your Windows PowerShell that running kafka. Now you will see enviroment data is sending to Kafka. Congratulations! You run this project successfully!

 ![](https://files.seeedstudio.com/wiki/xiao_esp32c6_kafka/29.png)

## Resources

- **[Link]** [Apache Kafka Introduction](https://kafka.apache.org/)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
