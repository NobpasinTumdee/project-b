import { useEffect } from "react";
import io from 'socket.io-client';

const socket = io('http://localhost:4000');

export type ExcelRow = {
    [key: string]: any;
};

export const useSocket = (
    setData: (data: ExcelRow[]) => void,
    setIsConnected: (status: boolean) => void,
) => {

    useEffect(() => {
        if (socket.connected) {
            setIsConnected(true);
        }

        socket.on("connect", () => {
            setIsConnected(true);
        });

        socket.on("disconnect", () => {
            setIsConnected(false);
        });

        socket.on("excelData", (items: ExcelRow[]) => {
            setData(items);
            console.log("Update excelData logs:", new Date().toString());
        });

        return () => {
            socket.off("connect");
            socket.off("disconnect");
            socket.off("excelData");
        };
    }, [setData, setIsConnected]);
};