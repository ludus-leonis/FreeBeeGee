/**
 * @file Does all the browser/document setup & page routing.
 * @copyright 2021-2027 Markus Leupold-Löwenthal
 * @license AGPL-3.0-or-later
 *
 * This file is part of FreeBeeGee.
 *
 * FreeBeeGee is free software: you can redistribute it and/or modify it under
 * the terms of the GNU Affero General Public License as published by the Free
 * Software Foundation, either version 3 of the License, or (at your option) any
 * later version.
 *
 * FreeBeeGee is distributed in the hope that it will be useful, but WITHOUT ANY
 * WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR
 * A PARTICULAR PURPOSE. See the GNU Affero General Public License for details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with FreeBeeGee. If not, see <https://www.gnu.org/licenses/>.
 */

import * as App from 'src/js/app.mjs'
import * as Tools from 'src/js/view/tools.mjs'

// --- startup & page routing --------------------------------------------------

if (typeof document !== 'undefined') {
  document.onreadystatechange = function (event) {
    if (document.readyState === 'complete') {
      if (document.getElementById('tool-bcrypt')) {
        return Tools.setupBcrypt()
      }

      // time to setup our routes
      App.route()
    }
  }
}
