# Grove - Chest Strap Heart Rate Sensor

URL: https://wiki.seeedstudio.com/Grove-Chest_Strap_Heart_Rate_Sensor/

![](https://files.seeedstudio.com/wiki/Grove-Chest_Strap_Heart_Rate_Sensor/img/Heart_rate_chest_belt_kit.jpg)

This heart rate chest strap kit contains a chest belt and a 5.3 KHz AM receiver module. The heart rate measurement kit can be used to monitor the heart rate of patients and athletes, meanwhile the result can be displayed on a screen via serial port and saved for analysis. The entire system has lots of advantages, e.g. high sensitivity, low power consumption and portability. Because the modules communicate with each other via AM, it is very convenient to let you move (notice that the effective distance is 30cm).

[![](https://files.seeedstudio.com/wiki/common/Get_One_Now_Banner.png)](https://www.seeedstudio.com/Grove-Chest-Strap-Heart-Rate-Sensor-p-1115.html)

## Features

- Low power consumption
- Wireless
- Convenient to use
- Built-in ferrite antenna
- High sensitivity
- Fully RoHS compliant

> **TIP**: More details about Grove modules please refer to [Grove System](https://wiki.seeedstudio.com/Grove_System/)

## Specifications

| Item | Min | Typical | Max | Unit |
| --- | --- | --- | --- | --- |
| Voltage | 3.0 | 5.0 | 5.5 | V |
| bust range | 65 |  | 145 | cm |
| Modulation mode | 5.3KHz AM modulate | 5.3KHz AM modulate | 5.3KHz AM modulate | / |
| Battery life | more than a half year (depending on your usage) | more than a half year (depending on your usage) | more than a half year (depending on your usage) | / |
| Effective receiving distance | 30 | 30 | 30 | cm |
| Receiving modules | 48 X 25 X 10 | 48 X 25 X 10 | 48 X 25 X 10 | mm |

## Application Ideas

- Heart rate monitor.

> **CAUTION**:
> **1**. The chest belt is powered by a CR2032 coin battery. Open the back cover with a coin to replace it.
>
> **2**. If not used for a long time please remove the battery.

## Usage

The following sketch demonstrates a simple application of using the Chest Strap Heart Rate Sensor to measure heart rate.

- Connect this module to the digital port D2 on your [base shield](https://www.seeedstudio.com/depot/grove-base-shield-p-754.html?cPath=132). And connect Grove-LED to Digital port 4.
- Plug the Base Shield into Arduino/Seeeduino.

 ![](https://files.seeedstudio.com/wiki/Grove-Chest_Strap_Heart_Rate_Sensor/img/Grove-Chest_Strap_Heart_Rate_Sensor.jpg)

- Copy and paste code below to a new Arduino sketch.

```text
    #define LED 4//indicator, Grove - LED is connected with D4 of Arduino
    boolean led_state = LOW;//state of LED, each time an external interrupt
                                    //will change the state of LED
    unsigned char counter;
    unsigned long temp[21];
    unsigned long sub;
    bool data_effect=true;
    unsigned int heart_rate;//the measurement result of heart rate

    const int max_heartpluse_duty = 2000;//you can change it follow your system's request.
                            //2000 meams 2 seconds. System return error
                            //if the duty overtrip 2 second.
    void setup()
    {
        pinMode(LED, OUTPUT);
        Serial.begin(9600);
        Serial.println("Please ready your chest belt.");
        delay(5000);
        arrayInit();
        Serial.println("Heart rate test begin.");
        attachInterrupt(0, interrupt, RISING);//set interrupt 0,digital port 2
    }
    void loop()
    {
        digitalWrite(LED, led_state);//Update the state of the indicator
    }
    /*Function: calculate the heart rate*/
    void sum()
    {
     if(data_effect)
        {
          heart_rate=1200000/(temp[20]-temp[0]);//60*20*1000/20_total_time
          Serial.print("Heart_rate_is:\t");
          Serial.println(heart_rate);
        }
       data_effect=1;//sign bit
    }
    /*Function: Interrupt service routine.Get the sigal from the external interrupt*/
    void interrupt()
    {
        temp[counter]=millis();
        Serial.println(counter,DEC);
        Serial.println(temp[counter]);
        switch(counter)
        {
            case 0:
                sub=temp[counter]-temp[20];
                Serial.println(sub);
                break;
            default:
                sub=temp[counter]-temp[counter-1];
                Serial.println(sub);
                break;
        }
        if(sub>max_heartpluse_duty)//set 2 seconds as max heart pluse duty
        {
            data_effect=0;//sign bit
            counter=0;
            Serial.println("Heart rate measure error,test will restart!" );
            arrayInit();
        }
        if (counter==20&&data_effect)
        {
            counter=0;
            sum();
        }
        else if(counter!=20&&data_effect)
        counter++;
        else
        {
            counter=0;
            data_effect=1;
        }

    }
    /*Function: Initialization for the array(temp)*/
    void arrayInit()
    {
        for(unsigned char i=0;i < 20;i ++)
        {
            temp[i]=0;
        }
        temp[20]=millis();
    }
```

- Upload the code.
- This is the signal when we are measuring the heart rate:

 ![](https://files.seeedstudio.com/wiki/Grove-Chest_Strap_Heart_Rate_Sensor/img/GROVE_heart_rate_chest_belt.bmp)
 ![](https://files.seeedstudio.com/wiki/Grove-Chest_Strap_Heart_Rate_Sensor/img/Grove-heart_rate_serial.jpg)

In the first of the figures which is a waveform diagram of the detected heartbeat, a high pulse comes when beating.

> **NOTE**:
> **1**. The chest belt's wings must have contact with your skin to get a high accuracy.
>
> **2**. The maximal distance between chest belt and receive module must be less than 30cm.

## Schematic Online Viewer

## Resources

- [Grove - Chest Strap Heart Rate Sensor EAGLE File](https://files.seeedstudio.com/wiki/Grove-Chest_Strap_Heart_Rate_Sensor/res/Grove-Heart_rate_chest_belt_V1.0eagle_file.zip)
- [Chest Strap Heart Rate Sensor Demo Code](https://files.seeedstudio.com/wiki/Grove-Chest_Strap_Heart_Rate_Sensor/res/MeasureHeartRate.zip)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
