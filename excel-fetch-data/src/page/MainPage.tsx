import { useState, useEffect } from 'react';
import { useSocket, type ExcelRow } from '../websocket';
import { getInitials } from '../websocket/getInitials';
import '../App.css';

const MainPage = () => {
    const [data, setData] = useState<ExcelRow[]>([]);
    const [isConnected, setIsConnected] = useState<boolean>(false);

    const [headers, setHeaders] = useState<string[]>([]);

    useSocket(setData, setIsConnected);

    useEffect(() => {
        if (data.length > 0) {
            setHeaders(Object.keys(data[0]));
        } else {
            setHeaders([]);
        }
    }, [data]); // ทำงานทุกครั้งที่ data เปลี่ยน


    const latestEntry = data.length > 0 ? data[data.length - 1] : null;

    const renderTable = () => {
        if (data.length === 0) {
            return <p className="loading-text">Loading data or file is empty...</p>;
        }

        return (
            <div className="table-scroll-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            {headers.map((header) => (
                                <th key={header}>{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.slice().reverse().map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {headers.map((header) => (
                                    <td key={`${rowIndex}-${header}`}>{row[header]}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="main-container">
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                rel="stylesheet"
            />

            <header className="main-header">
                <h1>Real-time Dashboard</h1>
                {isConnected ? (
                    <div className="live-indicator">
                        <span className="dot"></span> LIVE
                    </div>
                ) : (
                    <div className="live-indicator" style={{ backgroundColor: '#fed7d7', color: '#c53030' }}>
                        <span className="dot" style={{ backgroundColor: '#e53e3e' }}></span> OFFLINE
                    </div>
                )}
            </header>

            <div className="stats-grid">
                <div className="stat-card count-card">
                    <h3>ข้อมูลทั้งหมด</h3>
                    <div className="count">{data.length}</div>
                    <p>แถว</p>
                </div>

                <div className="stat-card profile-card">
                    <h3>รายการล่าสุด</h3>
                    <div className="profile-details">
                        <div className="avatar-placeholder">
                            {latestEntry ? getInitials(latestEntry['Name']) : '...'}
                        </div>
                        <div className="profile-info">
                            <h4>{latestEntry ? latestEntry['Name'] : 'Loading...'}</h4>
                            <p>{latestEntry ? latestEntry['Email'] : '...'}</p>
                            <span className="gid">
                                GID: {latestEntry ? latestEntry['GID:'] : '...'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="table-container">
                <h2>Data Log</h2>
                {renderTable()}
            </div>
        </div>
    );
};

export default MainPage;