import { useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import "react-pro-sidebar/dist/css/styles.css";
import { tokens } from "../../theme";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import CloudUploadIcon from '@mui/icons-material/CloudUploadOutlined';
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import ArticleIcon from '@mui/icons-material/ArticleOutlined';
import EmailIcon from '@mui/icons-material/EmailOutlined';
import InputIcon from '@mui/icons-material/InputOutlined';
import ViewKanbanIcon from '@mui/icons-material/ViewKanbanOutlined';
import SummarizeOutlinedIcon from '@mui/icons-material/SummarizeOutlined';

const Item = ({ title, to, icon, selected, setSelected }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <MenuItem
      active={selected === title}
      style={{
        color: colors.grey[100],
      }}
      onClick={() => setSelected(title)}
      icon={icon}
    >
      <Typography>{title}</Typography>
      <Link to={to} />
    </MenuItem>
  );
};

const Sidebar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [selected, setSelected] = useState("");

  return (
    <Box
      sx={{
        "& .pro-sidebar-inner": {
          background: `${colors.primary[400]} !important`,
        },
        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
        },
        "& .pro-inner-item:hover": {
          color: "black !important",
          fontWeight: "bold !important",
          backgroundColor: "#e0e0e0",
          borderRadius: "9999px",     
        },
        "& .pro-menu-item.active .pro-inner-item": {
          color: "#1DA1F2 !important",
        },
      }}
    >
      
      <ProSidebar collapsed={isCollapsed} >
        <Menu>
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlinedIcon /> : undefined}
            style={{
              color: colors.grey[100],
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                marginLeft="30px"
              >
                <Typography variant="h3" color={colors.grey[100]}>
                  SIPERJAKA
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlinedIcon />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {!isCollapsed && (
            <Box mb="25px">
              <Box display="flex" justifyContent="center" alignItems="center">
                <img
                  alt="siperjaka"
                  width="175px"
                  height="100px"
                  src={`../../assets/perjaka.jpg`}
                  style={{ cursor: "pointer", }}
                />
              </Box>
            </Box>
          )}

          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item
              title="Dashboard"
              to="/"
              icon={<HomeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Calendar"
              to="/calendar"
              icon={<CalendarTodayOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Input Pengurangan PBB"
              to="/PilihKategori"
              icon={<InputIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Kanban"
              to="/Kanban"
              icon={<ViewKanbanIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Laporan"
              to="/laporan"
              icon={<SummarizeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;